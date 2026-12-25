import sys


def main():
    data = sys.stdin.read().split()
    w = [int(x) for x in data[1:]]
    n = len(w)
    mod = 1000000007
    plans = [0] * (n + 1)
    plans[0] = 1
    seen = {}
    left = 0
    for i in range(1, n + 1):
        left = max(left, seen.get(w[i - 1], 0))
        seen[w[i - 1]] = i
        total = 0
        for j in range(left, i - 1):
            total += plans[j]
        plans[i] = total % mod
    print(plans[n])


main()
