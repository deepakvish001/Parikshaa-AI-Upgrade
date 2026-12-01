import sys


def bags_at(a, p, t):
    # Bags needed with bag size p: a shop that needs x kilos gets ceil(x / p) bags.
    # Stop as soon as the count passes t: "not enough bags" is already known.
    total = 0
    for x in a:
        total += (x + p - 1) // p
        if total > t:
            return total
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    # Every shop needs at least 1 bag, whatever the size. With fewer than n bags nothing works.
    if t < n:
        sys.stdout.write("-1\n")
        return
    # Decision: are t bags enough with size p? If p works, p + 1 works too.
    # lo = 1 is the smallest bag; hi = max(a) works, because then every shop gets 1 bag and n <= t.
    lo, hi = 1, max(a)
    ans = hi  # viz: range
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        bags = bags_at(a, mid, t)  # viz: mid
        if bags <= t:
            ans = mid
            hi = mid - 1  # viz: yes
        else:
            lo = mid + 1  # viz: no
    sys.stdout.write(f"{ans} {bags_at(a, ans, t)}\n")


main()
