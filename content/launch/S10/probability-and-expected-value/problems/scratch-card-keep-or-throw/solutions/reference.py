import sys
import math


def best_prize(a, k):
    n = len(a)
    a = sorted(a)
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + a[i]
    value = suffix[0] / n
    left = k - 1
    c = 0
    while left > 0:
        while c < n and a[c] <= value:  # viz: pass
            c += 1
        if c == n:
            break
        target = suffix[c] / (n - c)
        steps = left
        if target > a[c] and c > 0:
            ratio = (target - a[c]) / (target - value)
            need = math.ceil(math.log(ratio) / math.log1p(-(n - c) / n))
            steps = min(left, max(1, need))
        value = target - (target - value) * (c / n) ** steps  # viz: jump
        left -= steps
    return value


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(f"{best_prize(data[2:], data[1]):.10f}")


main()
