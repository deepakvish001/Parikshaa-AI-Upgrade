import sys
from collections import deque


def main():
    data = iter(map(int, sys.stdin.read().split()))
    q = next(data)
    rakes = {1: deque(), 2: deque()}
    alive = 0
    out = []
    for _ in range(q):
        op, r = next(data), next(data)
        c = rakes[r]
        if op in (1, 2):
            v = next(data)
            alive += 1
            if op == 1:
                c.appendleft(v)
            else:
                c.append(v)
        elif op == 3:
            if c:
                c.popleft()
                alive -= 1
        elif op == 4:
            c.reverse()
        elif op == 5:
            v = next(data)
            kept = deque(x for x in c if x != v)
            alive -= len(c) - len(kept)
            c = rakes[r] = kept
        else:
            s = next(data)
            if s != r:
                c.extend(rakes[s])
                rakes[s] = deque()
        out.append(f"{len(c)} {c[0] if c else -1} {c[-1] if c else -1} {alive}")
    for r in (1, 2):
        out.append(" ".join(["rake"] + [str(x) for x in rakes[r]]))
    print("\n".join(out))


main()
