import sys


def hours_at(a, s, h):
    # Hours to peel every crate at speed s: a crate of x mangoes takes ceil(x / s) hours.
    # Stop as soon as the total passes h: the answer "too slow" is already known.
    total = 0
    for x in a:
        total += (x + s - 1) // s
        if total > h:
            return total
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, h = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    # Decision: can every crate be peeled in h hours at speed s? If s works, s + 1 works too.
    # lo = 1 is the slowest speed; hi = max(a) always works, because then each crate takes 1 hour and n <= h.
    lo, hi = 1, max(a)
    ans = hi  # viz: range
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        hours = hours_at(a, mid, h)  # viz: mid
        if hours <= h:
            ans = mid
            hi = mid - 1  # viz: yes
        else:
            lo = mid + 1  # viz: no
    sys.stdout.write(f"{ans}\n")


main()
