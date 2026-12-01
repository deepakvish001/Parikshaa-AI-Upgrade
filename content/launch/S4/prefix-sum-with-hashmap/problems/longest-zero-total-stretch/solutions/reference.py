import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # first[p] = the first index i where the running total pre (days 0..i) equals p.
    # The empty start, before day 0, has total 0 at index -1.
    first = {0: -1}
    pre = 0
    best = 0
    for i in range(n):
        pre += a[i]
        if pre in first:
            # Days first[pre] + 1 .. i add up to pre - pre = 0.
            length = i - first[pre]  # viz: seen
            if length > best:
                best = length  # viz: better
        else:
            # Only the first index is stored: a later equal total never replaces it.
            first[pre] = i  # viz: new
    sys.stdout.write(f"{best}\n")


main()
