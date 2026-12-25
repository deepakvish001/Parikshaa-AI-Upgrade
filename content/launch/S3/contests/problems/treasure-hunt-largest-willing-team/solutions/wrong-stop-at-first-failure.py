import sys


def biggest_team(lo, hi):
    n = len(lo)
    change = [0] * (n + 2)
    for low, high in zip(lo, hi):
        if low <= n:
            change[low] += 1
            change[min(high, n) + 1] -= 1
    willing = 0
    best = 0
    for k in range(1, n + 1):
        willing += change[k]  # viz: size
        if willing >= k:
            best = k
        elif best:
            break
    return best


def main():
    data = sys.stdin.read().split()
    lo = [int(x) for x in data[1::2]]
    hi = [int(x) for x in data[2::2]]
    print(biggest_team(lo, hi))


main()
