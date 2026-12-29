class Follower:
    def __init__(self, term, log):
        self.term, self.log, self.commit = term, log, 0

    def append(self, t, prev, prev_term, entries, commit):
        if t < self.term:
            return (self.term, False, 0)
        self.term = t
        if prev > 0 and (len(self.log) < prev or self.log[prev - 1][0] != prev_term):
            return (self.term, False, 0)
        del self.log[prev:]
        for i, entry in enumerate(entries, prev):
            if i < len(self.log) and self.log[i][0] != entry[0]:
                del self.log[i:]
            if i == len(self.log):
                self.log.append(entry)
        match = prev + len(entries)
        self.commit = max(self.commit, min(commit, match))
        return (self.term, True, match)


class Leader:
    def __init__(self, term, log, n):
        self.term, self.log, self.n = term, log, n
        self.commit, self.over = 0, False
        self.next = {f: len(log) + 1 for f in range(1, n)}
        self.match = {f: 0 for f in range(1, n)}

    def reply(self, f, t, ok, match):
        if t > self.term:
            self.over = True
            return
        if not ok:
            self.next[f] = max(self.next[f] - 1, self.match[f] + 1)
            return
        self.match[f] = max(self.match[f], match)
        self.next[f] = self.match[f] + 1
        place = len(self.log)
        while place > self.commit and self.log[place - 1][0] == self.term:
            have = 1 + sum(m >= place for m in self.match.values())
            if 2 * have > self.n:
                self.commit = place
                return
            place -= 1


# ---- The program around your classes. ----
def main():
    q = int(input())
    n, most = [int(x) for x in input().split()]
    servers = []
    for i in range(n):
        first, *rest = input().split()
        log = [(int(e.split(":")[0]), e.split(":")[1]) for e in rest]
        servers.append(Follower(int(first), log) if i else Leader(int(first), log, n))
    leader, waiting = servers[0], []
    for _ in range(q - 1 - n):
        kind, x = input().split()
        if kind in ("ball", "send"):
            if leader.over:
                print("no leader")
            elif kind == "ball":
                leader.log.append((leader.term, x))
                print("ball at", len(leader.log))
            else:
                prev = leader.next[int(x)] - 1
                prev_term = leader.log[prev - 1][0] if prev > 0 else 0
                entries = leader.log[prev:prev + most]
                waiting.append((0, int(x), (leader.term, prev, prev_term, entries, leader.commit)))
                print(f"to {x}: prev {prev} term {prev_term}, entries {len(entries)}, commit {leader.commit}")
            continue
        if not waiting:
            print("no message")
            continue
        place = int(x) % len(waiting)
        source, to, body = waiting[place] if kind == "copy" else waiting.pop(place)
        if kind == "lose":
            print(f"lost from {source} to {to}")
        elif to > 0:
            t, prev, prev_term, entries, commit = body
            f = servers[to]
            t, ok, match = f.append(t, prev, prev_term, list(entries), commit)
            waiting.append((to, 0, (t, ok, match)))
            print(f"{to}: {'yes' if ok else 'no'} {match} term {t}, length {len(f.log)}, commit {f.commit}")
        elif leader.over:
            print("no leader")
        else:
            leader.reply(source, *body)
            print("leader over" if leader.over else f"from {source}: leader commit {leader.commit}")
    for i, server in enumerate(servers):
        print(" ".join([f"log {i} commit {server.commit}"] + [f"{t}:{ball}" for t, ball in server.log]))


main()
