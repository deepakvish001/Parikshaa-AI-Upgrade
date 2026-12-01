import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Desk i + 1 (index i) must end with roll i + 1, so roll r belongs at index r - 1.
    swaps = 0
    i = 0
    while i < n:
        r = a[i]
        if r != i + 1:
            # Work out the target index first, then swap: the sheet r lands on its own desk for good.
            j = r - 1
            a[i], a[j] = a[j], a[i]
            swaps += 1  # viz: swap
        else:
            # This desk holds its own sheet: Shankar moves on.
            i += 1  # viz: next
    sys.stdout.write(" ".join(map(str, a)) + "\n" + str(swaps) + "\n")


main()
