import sys


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, m, k = v[0], v[1], v[2]
    row = tuple(v[3:3 + n])
    friend = set()
    for i in range(k):
        a, b = v[3 + n + 2 * i], v[4 + n + 2 * i]
        friend.add((a, b))
        friend.add((b, a))
    seen = {row}
    stack = [row]
    while stack:
        cur = stack.pop()
        for i in range(n - 1):
            if (cur[i], cur[i + 1]) in friend:
                nxt = cur[:i] + (cur[i + 1], cur[i]) + cur[i + 2:]
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
    print(*min(seen))


main()
