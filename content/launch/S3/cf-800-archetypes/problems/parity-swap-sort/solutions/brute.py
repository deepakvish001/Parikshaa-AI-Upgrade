import sys
from collections import deque

# Search every order reachable with the allowed moves (swap 2 neighbours whose sum is
# odd) and check whether the sorted order is among them. Fine for n up to 8.


def can(a):
    start, goal = tuple(a), tuple(sorted(a))
    seen = {start}
    q = deque([start])
    while q:
        cur = q.popleft()
        if cur == goal:
            return True
        for i in range(len(cur) - 1):
            if (cur[i] + cur[i + 1]) % 2 == 1:
                nxt = list(cur)
                nxt[i], nxt[i + 1] = nxt[i + 1], nxt[i]
                nxt = tuple(nxt)
                if nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
    return False


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        if n > 9:
            sys.exit("brute: n is too big")
        out.append("YES" if can(a) else "NO")
    print("\n".join(out))


main()
