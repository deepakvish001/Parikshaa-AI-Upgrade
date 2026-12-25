import sys


def weight_log(n, a, b, lo, hi):
    spare = n - 1 - abs(a - b)
    if spare < 0 or spare % 2 or (spare and lo == hi):
        return []
    log = [a]
    step = 1 if b > a else -1
    while log[-1] != b:
        log.append(log[-1] + step)  # viz: walk
    other = b + 1 if b < hi else b - 1
    for _ in range(spare // 2):
        log.append(other)  # viz: away
        log.append(b)
    return log


def main():
    n, a, b, lo, hi = map(int, sys.stdin.read().split())
    log = weight_log(n, a, b, lo, hi)
    print(*(log or [-1]))


main()
