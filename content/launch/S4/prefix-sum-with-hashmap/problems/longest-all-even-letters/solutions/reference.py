import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    # mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
    # first[mask]: the first index where the prefix had this mask; -1 stands for the empty prefix.
    first = {0: -1}
    mask = 0
    best = 0
    for i in range(n):
        mask ^= 1 << (ord(s[i]) - 97)
        if mask in first:
            start = first[mask]
            if i - start > best:
                best = i - start   # viz: record
        else:
            first[mask] = i   # viz: new
    print(best)


main()
