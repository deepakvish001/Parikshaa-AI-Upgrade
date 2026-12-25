import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, c = int(data[3 + 3 * i]), int(data[4 + 3 * i]), int(data[5 + 3 * i])
        out[a].append((b, c))
    total = 0
    for s in range(1, n + 1):
        seen = set()
        todo = [(s, 0)]
        risky = False
        while todo and not risky:
            x, mark = todo.pop()
            for y, c in out[x]:
                nxt = (y, (mark + c) % k)
                if y == s and nxt[1] != 0:
                    risky = True
                if nxt not in seen:
                    seen.add(nxt)
                    todo.append(nxt)
        total += risky
    print(total)


main()
