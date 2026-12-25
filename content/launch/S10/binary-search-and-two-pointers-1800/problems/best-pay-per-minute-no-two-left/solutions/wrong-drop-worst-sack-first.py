import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:n + 1]
    t = data[n + 1:]
    kept = [True] * n
    money, minutes = sum(w), sum(t)
    for i in sorted(range(n), key=lambda j: w[j] / t[j]):
        if n == 1:
            break
        if (i > 0 and not kept[i - 1]) or (i + 1 < n and not kept[i + 1]):
            continue
        if w[i] * minutes < money * t[i]:
            kept[i] = False
            money -= w[i]
            minutes -= t[i]
    print(100 * money // minutes)


main()
