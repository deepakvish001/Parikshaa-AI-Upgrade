import sys


def can_level(a, x):
    # Mistake: walks from the door to the back wall and pushes the extra grain backwards,
    # into sack i + 1, which no move allows.
    carry = 0
    for i in range(len(a) - 1):
        v = a[i] + carry
        carry = v - x if v > x else 0
    return a[-1] + carry <= x


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    lo, hi = 0, max(a)
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if can_level(a, mid):
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()
