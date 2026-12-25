import sys


def main():
    nums = iter(map(int, sys.stdin.read().split()))
    opening = next(nums)
    n = next(nums)
    money = opening
    first = []
    for _ in range(n):
        money += next(nums)
        first.append(money)
    m = next(nums)
    before = opening
    second = []
    for _ in range(m):
        now = next(nums)
        second.append(now - before)
        before = now
    print(*first)
    print(*second)


main()
