import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    r, c = int(data[0]), int(data[1])
    vals = data[2:]
    grid = [[int(vals[i * c + j]) for j in range(c)] for i in range(r)]   # viz: grid
    row_sum = [0] * r
    col_sum = [0] * c
    for i in range(r):
        for j in range(c):
            v = grid[i][j]
            row_sum[i] += v
            col_sum[j] += v                                                # viz: add
    out.append(" ".join(map(str, row_sum)))
    out.append(" ".join(map(str, col_sum)))                                # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
