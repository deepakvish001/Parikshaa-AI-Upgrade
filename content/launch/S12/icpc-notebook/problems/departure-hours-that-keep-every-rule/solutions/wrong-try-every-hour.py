import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, m = data[:3]
    spans = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    rest = data[3 + 2 * n:]
    due = [[] for _ in range(n)]
    for i in range(m):
        kind, u, v, s = rest[4 * i:4 * i + 4]
        due[max(u, v) - 1].append((kind, u - 1, v - 1, s))
    t = [0] * n
    i = 0
    t[0] = spans[0][0] - 1
    while i >= 0:
        t[i] += 1
        if t[i] > spans[i][1]:
            i -= 1
            continue
        for kind, u, v, s in due[i]:
            a, b = t[u], t[v]
            if not (a + b <= s if kind == 1 else a + b >= s if kind == 2 else a - b >= s):
                break
        else:
            if i == n - 1:
                print("YES")
                print(*t)
                return
            i += 1
            t[i] = spans[i][0] - 1
    print("NO")


main()
