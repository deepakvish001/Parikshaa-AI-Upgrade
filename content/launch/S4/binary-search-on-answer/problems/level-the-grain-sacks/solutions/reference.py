import sys


def can_level(a, x):
    # Can every sack end with at most x kilos? Walk from the back wall to the door.
    carry = 0   # kilos that must be poured from sack i into sack i - 1
    for i in range(len(a) - 1, 0, -1):
        v = a[i] + carry
        carry = v - x if v > x else 0   # viz: pour
    return a[0] + carry <= x


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    lo, hi = 0, max(a)   # 0: no sack can be lighter; max(a): making no move already works
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if can_level(a, mid):
            ans = mid   # viz: yes
            hi = mid - 1
        else:
            lo = mid + 1   # viz: no
    sys.stdout.write(str(ans) + "\n")


main()
