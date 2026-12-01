import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]; a[0] is not a day
    # last[v] = the LAST day index d (0..r-1) with pre[d] == v; pre[0] = 0 belongs to day 0
    last = {0: 0}
    pre = 0
    for r in range(1, n + 1):
        pre += a[r]
        need = pre - k   # viz: day
        if need in last:
            l = last[need] + 1
            sys.stdout.write(f"{l} {r}\n")   # viz: found
            return
        last[pre] = r   # store AFTER the lookup, so a stretch is never empty
    sys.stdout.write("-1\n")


main()
