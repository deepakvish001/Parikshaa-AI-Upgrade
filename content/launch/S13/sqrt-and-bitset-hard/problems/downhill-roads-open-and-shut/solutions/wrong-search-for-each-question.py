import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    leaving = [[] for _ in range(n + 1)]
    for e in range(1, m + 1):
        a, b = data[1 + 2 * e:3 + 2 * e]
        leaving[a].append((b, e))
    shut = set()
    at = 3 + 2 * m
    for _ in range(q):
        if data[at] == 1:
            shut ^= {data[at + 1]}
            at += 2
            continue
        u, v = data[at + 1:at + 3]
        at += 3
        seen, todo = {u}, [u]
        while todo:
            for b, e in leaving[todo.pop()]:
                if e not in shut and b not in seen:
                    seen.add(b)
                    todo.append(b)
        print("YES" if v in seen else "NO")


main()
