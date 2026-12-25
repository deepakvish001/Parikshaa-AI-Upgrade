import sys


def matching_joins(colour, cuts):
    # colour[i] is the colour of frame i (index 0 unused). Return the counts.
    n = len(colour) - 1
    left = [i - 1 for i in range(n + 2)]
    right = [i + 1 for i in range(n + 2)]
    col = colour + [0]
    count = 0
    for i in range(1, n):
        if col[i] == col[i + 1]:
            count += 1
    out = []
    for x in cuts:
        a, b = left[x], right[x]
        count -= (col[a] == col[x]) + (col[x] == col[b])
        count += a > 0 and b <= n and col[a] == col[b]
        right[a], left[b] = b, a
        out.append(count)  # viz: cut
    return out


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    print(*matching_joins([0] + data[2:2 + n], data[2 + n:]))


main()
