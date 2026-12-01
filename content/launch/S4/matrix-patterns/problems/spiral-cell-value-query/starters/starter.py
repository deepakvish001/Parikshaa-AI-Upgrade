import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    out = []
    pos = 3
    for _ in range(q):
        r, c = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = 0   # TODO: the number written on the tent in row r, column c
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
