import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    out = [[] for _ in range(n + 1)]
    sizes = {0}
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        out[u].append((v, w))
        sizes.add(w)
    at = 3 + 3 * m
    for k in range(q):
        a, b = data[at + 2 * k], data[at + 2 * k + 1]
        answer = -1
        for size in sorted(sizes):
            seen = {(a, False)}
            stack = [(a, False)]
            while stack:
                x, used = stack.pop()
                for v, w in out[x]:
                    nexts = []
                    if w <= size:
                        nexts.append((v, used))
                    if not used:
                        nexts.append((v, True))
                    for state in nexts:
                        if state not in seen:
                            seen.add(state)
                            stack.append(state)
            if (b, False) in seen or (b, True) in seen:
                answer = size
                break
        print(answer)


main()
