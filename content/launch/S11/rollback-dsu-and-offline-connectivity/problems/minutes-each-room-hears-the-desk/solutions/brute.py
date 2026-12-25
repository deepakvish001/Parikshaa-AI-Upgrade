import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, end = data[:3]
    tubes = [data[3 + 4 * i:7 + 4 * i] for i in range(m)]
    times = {0, end}
    for u, v, left, right in tubes:
        times.add(left)
        times.add(right)
    times = sorted(times)
    total = [0] * (n + 1)
    for a, b in zip(times, times[1:]):
        near = {}
        for u, v, left, right in tubes:
            if left <= a and b <= right:
                near.setdefault(u, []).append(v)
                near.setdefault(v, []).append(u)
        seen = {1}
        stack = [1]
        while stack:
            u = stack.pop()
            total[u] += b - a
            for v in near.get(u, ()):
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
    print(*total[1:])


main()
