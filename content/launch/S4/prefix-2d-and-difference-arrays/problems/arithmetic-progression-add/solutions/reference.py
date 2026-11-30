import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    # e is the difference of the difference. A round l..r adds 1, 2, ..., length to seats l..r:
    # +1 at l starts the growth, -(length + 1) at r + 1 stops it and takes the sweets back,
    # +length at r + 2 undoes the extra step down. Seats n + 1 and n + 2 only hold clean-up.
    e = [0] * (n + 3)
    # slope[j] = e[1] + ... + e[j]: how much seat j gets more than seat j - 1
    # a[j] = slope[1] + ... + slope[j]: the laddoos of seat j
    slope = [0] * (n + 1)
    a = [0] * (n + 1)
    pos = 2
    for _ in range(m):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        length = r - l + 1
        e[l] += 1
        e[r + 1] -= length + 1
        e[r + 2] += length   # viz: op
    for j in range(1, n + 1):
        slope[j] = slope[j - 1] + e[j]
        a[j] = a[j - 1] + slope[j]   # viz: seat
    sys.stdout.write(" ".join(map(str, a[1:])) + "\n")


main()
