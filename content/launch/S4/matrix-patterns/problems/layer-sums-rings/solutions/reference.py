import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [[int(t) for t in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    cols = [list(c) for c in zip(*a)]  # cols[j] is column j, so a side of a ring is 1 slice
    out = []
    top, bottom, left, right = 0, n - 1, 0, m - 1
    while top <= bottom and left <= right:
        s = sum(a[top][left:right + 1])  # viz: top
        s += sum(cols[right][top + 1:bottom + 1])  # viz: right
        if top < bottom:  # a second row exists: add the bottom row, without its right corner
            s += sum(a[bottom][left:right])  # viz: bottom
        if left < right:  # a second column exists: add the left column, without both corners
            s += sum(cols[left][top + 1:bottom])  # viz: left
        out.append(s)  # viz: ring
        top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
