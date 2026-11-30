import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:2 + n]]
    total = sum(v)   # the value of 1 full copy of the pattern
    # Kadane on 1 copy when k = 1, else on 2 copies in a row: the best piece of 2 copies may
    # wrap from the end of one copy into the start of the next.
    cells = n if k == 1 else 2 * n
    cur = 0
    best2 = v[0]   # any 1 strip is a valid piece, so the best is at least v[0]
    for i in range(cells):
        cur = cur + v[i % n] if cur > 0 else v[i % n]   # extend, or start fresh at this strip
        best2 = max(best2, cur)   # viz: cell
    ans = best2
    if k >= 2 and total > 0:
        ans = best2 + (k - 2) * total   # viz: repeat
    sys.stdout.write(str(ans) + "\n")


main()
