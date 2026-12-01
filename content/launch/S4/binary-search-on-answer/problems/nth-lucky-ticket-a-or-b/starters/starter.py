import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        ans = 0
        # TODO: the n-th positive integer divisible by a or by b
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
