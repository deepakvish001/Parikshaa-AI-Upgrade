import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    r, c = int(data[0]), int(data[1])
    flat = data[2:2 + r * c]          # row 1, then row 2, ...: cell (i, j) is at (i - 1) * c + (j - 1)
    pos = 2 + r * c
    q = int(data[pos])
    for k in range(q):
        i, j = int(data[pos + 1 + 2 * k]), int(data[pos + 2 + 2 * k])
        idx = (i - 1) * c + (j - 1)                      # viz: idx
        out.append(flat[idx].decode())                    # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
