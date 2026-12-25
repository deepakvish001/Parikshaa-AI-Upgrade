import sys


def main():
    rows = sys.stdin.read().split("\n")
    d, s, q = map(int, rows[0].split())
    office = {}
    state = {}
    value = {}
    followers = {}
    out = []

    def settle(i, good, x, events):
        state[i] = "kept" if good else "returned"
        events.append((i, "ok" if good else "no", x))

    for row in rows[1:q + 1]:
        p = row.split()
        cmd, a = p[0], int(p[1])
        events = []
        if cmd == "ask":
            head = state.get(a, "empty")
        elif cmd in ("open", "break"):
            head = "done"
            if a not in office:
                office[a] = (cmd == "open", int(p[2]))
                for i in followers.pop(a, []):
                    settle(i, *office[a], events)
        else:
            if a in state:
                head = "false"
            else:
                head = "true"
                if cmd == "wait":
                    j = int(p[2])
                    if j in office:
                        settle(a, *office[j], events)
                    else:
                        state[a] = "waiting"
                        followers.setdefault(j, []).append(a)
                else:
                    settle(a, cmd == "yes", int(p[2]), events)
        out.append(head + "".join(f" {i}={w}:{x}" for i, w, x in sorted(events)))
    print("\n".join(out))


main()
