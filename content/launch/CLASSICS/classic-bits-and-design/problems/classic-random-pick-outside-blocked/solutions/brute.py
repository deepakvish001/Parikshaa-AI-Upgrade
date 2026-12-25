import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    resting = set(data[3:3 + m])
    rs = data[3 + m:]
    k = n - m
    high = [v for v in range(k, n) if v not in resting]
    seat = list(range(k))
    used = 0
    for i in range(k):
        if i in resting:
            seat[i] = high[used]
            used += 1
    print(*[seat[r] for r in rs])


main()
