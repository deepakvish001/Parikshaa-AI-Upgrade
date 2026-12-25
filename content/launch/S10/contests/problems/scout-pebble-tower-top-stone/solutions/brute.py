import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    row = data[2]
    out = []
    for k in range(q):
        l, r = int(data[3 + 2 * k]), int(data[4 + 2 * k])
        floor = [int(c) for c in row[l - 1:r]]
        while len(floor) > 1:
            floor = [floor[i] ^ floor[i + 1] for i in range(len(floor) - 1)]
        out.append(str(floor[0]))
    print("".join(out))


main()
