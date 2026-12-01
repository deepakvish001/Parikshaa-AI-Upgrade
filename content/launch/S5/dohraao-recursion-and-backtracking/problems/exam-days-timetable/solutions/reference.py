import sys

sys.setrecursionlimit(10000)


def plan_days(n, k, allowed, adj):
    # allowed[v]: bitmask of the days paper v may take (bit d - 1 for day d).
    # options[v]: the days still possible for v, given the papers already placed.
    options = allowed[:]
    day = [0] * n

    def fill(left):
        if left == 0:
            return True
        # Most constrained first: the unplaced paper with the fewest options (smaller number on a tie).
        v = -1
        for u in range(n):
            if day[u] == 0 and (v == -1 or bin(options[u]).count("1") < bin(options[v]).count("1")):
                v = u
        choices = bin(options[v]).count("1")  # viz: pick
        for d in range(1, k + 1):
            bit = 1 << (d - 1)
            if not options[v] & bit:
                continue
            day[v] = d  # viz: place
            # Forward check: neighbours that are not placed lose day d.
            changed = []
            dead = False
            for u in adj[v]:
                if day[u] == 0 and options[u] & bit:
                    options[u] ^= bit
                    changed.append(u)
                    if options[u] == 0:
                        dead = True
            if not dead and fill(left - 1):
                return True
            # Day d did not work for paper v: give the neighbours their day back.
            for u in changed:
                options[u] |= bit
            day[v] = 0  # viz: undo
        return False

    fill(n)
    return day


def main():
    data = sys.stdin.buffer.read().split()
    pos = 0
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    allowed = []
    for _ in range(n):
        c = int(data[pos])
        mask = 0
        for d in data[pos + 1:pos + 1 + c]:
            mask |= 1 << (int(d) - 1)
        allowed.append(mask)
        pos += 1 + c
    adj = [[] for _ in range(n)]
    for _ in range(m):
        u, v = int(data[pos]) - 1, int(data[pos + 1]) - 1
        pos += 2
        adj[u].append(v)
        adj[v].append(u)
    day = plan_days(n, k, allowed, adj)
    print(" ".join(map(str, day)))


main()
