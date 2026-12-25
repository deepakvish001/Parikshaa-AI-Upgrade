import sys


def count_bundles(s, D):
    D = max(0, D - 1)
    mod = 1000000007
    n = len(s)
    offset = 2 * n + 2
    bucket = [0] * (4 * n + 5)
    bucket[offset] = 1
    total = offset
    window = 1
    ways = 1
    for ch in s:
        if ch == "C":
            total += 1
            window += bucket[total + D] if total + D < len(bucket) else 0
            window -= bucket[total - D - 1] if total - D - 1 >= 0 else 0
        else:
            total -= 1
            window += bucket[total - D] if total - D >= 0 else 0
            window -= bucket[total + D + 1] if total + D + 1 < len(bucket) else 0
        ways = window % mod  # viz: add
        bucket[total] = (bucket[total] + ways) % mod
        window += ways
    return ways


def main():
    data = sys.stdin.read().split()
    D, s = int(data[1]), data[2]
    print(count_bundles(s, D))


main()
