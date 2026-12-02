import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = []
        for i in range(n):
            a.append([int(x) for x in data[pos:pos + m]])
            pos += m
        # slash[i + j]: total of the "/" line through (i, j). back[i - j + m - 1]: total of the "\" line.
        # i - j runs from -(m - 1) to n - 1, so adding m - 1 makes it 0 .. n + m - 2.
        slash = [0] * (n + m - 1)
        back = [0] * (n + m - 1)
        for i in range(n):
            row = a[i]
            for j in range(m):
                slash[i + j] += row[j]
                back[i - j + m - 1] += row[j]
        best = -1
        for i in range(n):
            for j in range(m):
                # The plot under the drone is on both lines, so it is added twice: take it off once.
                seen = slash[i + j] + back[i - j + m - 1] - a[i][j]
                best = max(best, seen)  # viz: cell
        out.append(str(best))
    sys.stdout.write("\n".join(out) + "\n")


main()
