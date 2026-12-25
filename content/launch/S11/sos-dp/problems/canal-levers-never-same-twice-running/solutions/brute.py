import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, m, k = data[:4]
    a = data[4:4 + n]
    ways = {(0, -1): 1}
    for _ in range(k):
        step = {}
        for (state, last), w in ways.items():
            for i in range(n):
                if i != last:
                    key = (state ^ a[i], i)
                    step[key] = (step.get(key, 0) + w) % 998244353
        ways = step
    total = [0] * (1 << m)
    for (state, _), w in ways.items():
        total[state] = (total[state] + w) % 998244353
    print(*[total[t] for t in data[4 + n:]])


main()
