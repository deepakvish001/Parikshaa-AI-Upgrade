import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        d1, m1, y1, d2, m2, y2 = map(int, data[pos:pos + 6])
        pos += 6
        # TODO: the number of days between d1.m1.y1 and d2.m2.y2
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
