import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    out = []
    pos = 2
    for _ in range(q):
        kind, val = data[pos], int(data[pos + 1])
        pos += 2
        ans = 0
        # TODO: kind b"pos" -> the code at seat val; kind b"find" -> the seat of code val
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
