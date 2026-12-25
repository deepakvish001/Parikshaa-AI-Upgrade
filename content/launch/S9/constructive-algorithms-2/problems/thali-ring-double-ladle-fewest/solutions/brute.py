import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = [data[1 + n + i] - data[1 + i] for i in range(n)]
    reach = sum(abs(v) for v in d) + 1
    best = None
    for t in range(-reach, reach + 1):
        x = []
        last = t
        for i in range(n):
            last = d[i] - last
            x.append(last)
        if last == t:
            effort = sum(abs(v) for v in x)
            if best is None or effort < best[0]:
                best = (effort, x)
    if best is None:
        print("NO")
    else:
        print("YES")
        print(*best[1])


main()
