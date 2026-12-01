import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # first[p] = the first index i where the running total of days 0..i equals p.
    # The empty start, before day 0, has total 0 at index -1.
    first = {0: -1}
    pre = 0
    best = 0
    for i in range(n):
        pre += a[i]
        # days j + 1 .. i add up to pre - first-total, so we need an earlier total pre - k
        need = pre - k  # viz: look
        if need in first:
            length = i - first[need]
            if length > best:
                best = length  # viz: better
        if pre not in first:
            # keep only the first index of each total: an earlier start is a longer stretch
            first[pre] = i
    sys.stdout.write(f"{best}\n")


main()
