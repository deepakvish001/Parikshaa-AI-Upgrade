import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q = next(d), next(d)
    nxt = [0] + [next(d) for _ in range(n)]
    for _ in range(q):
        a, b, w = next(d), next(d), next(d)
        path, seen = [], {}
        x = a
        while x not in seen:
            seen[x] = len(path)
            path.append(x)
            x = nxt[x]
        back = seen[x]

        def place(t):
            if t < len(path):
                return path[t]
            return path[back + (t - back) % (len(path) - back)]

        answer = -1
        if b in seen and seen[b] <= w:
            answer = seen[b]
        else:
            x, y = place(w), b
            for t in range(2 * n + 1):
                if x == y:
                    answer = w + t
                    break
                x, y = nxt[x], nxt[y]
        print(answer)


main()
