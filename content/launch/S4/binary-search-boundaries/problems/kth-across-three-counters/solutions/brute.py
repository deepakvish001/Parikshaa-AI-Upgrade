import sys


def main():
    data = sys.stdin.buffer.read().split()
    n1, n2, n3, q = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    pos = 4
    L = []
    for c in (n1, n2, n3):
        L.append([int(x) for x in data[pos:pos + c]])
        pos += c
    out = []
    for _ in range(q):
        p1, p2, p3, k = (int(x) for x in data[pos:pos + 4])
        pos += 4
        picked = sorted(L[0][:p1] + L[1][:p2] + L[2][:p3])
        out.append(picked[k - 1])
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
