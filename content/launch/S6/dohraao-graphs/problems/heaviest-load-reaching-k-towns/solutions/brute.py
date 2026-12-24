import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    limits = sorted({w for u, v, w in roads}, reverse=True)
    at = 3 + 3 * m
    for i in range(q):
        s, k = data[at + 2 * i], data[at + 2 * i + 1]
        answer = -1
        for limit in limits:
            reached = {s}
            stack = [s]
            while stack:
                x = stack.pop()
                for u, v, w in roads:
                    if w >= limit:
                        for a, b in ((u, v), (v, u)):
                            if a == x and b not in reached:
                                reached.add(b)
                                stack.append(b)
            if len(reached) >= k:
                answer = limit
                break
        print(answer)


main()
