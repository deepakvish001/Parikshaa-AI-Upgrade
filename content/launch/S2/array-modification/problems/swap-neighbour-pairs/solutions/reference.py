import sys


def swap_neighbour_pairs(a):
    # Swap boxes 0 and 1, then 2 and 3, and so on, in place. With an odd length the last box stays.
    i = 0
    while i + 1 < len(a):
        tmp = a[i]
        a[i] = a[i + 1]
        a[i + 1] = tmp  # viz: swap
        i += 2


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    swap_neighbour_pairs(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")  # viz: print


main()
