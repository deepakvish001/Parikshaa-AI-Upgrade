import sys


def main():
    data = sys.stdin.buffer.read().split()
    n1, n2, n3, q = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    pos = 4
    heats = []   # the 3 timing counters' lists, each sorted
    for c in (n1, n2, n3):
        heats.append([int(x) for x in data[pos:pos + c]])
        pos += c
    out = []
    for _ in range(q):
        p1, p2, p3, k = (int(x) for x in data[pos:pos + 4])
        pos += 4
        # TODO: the k-th smallest time among the first p1, p2, p3 times of the 3 heats
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
