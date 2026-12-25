import sys


def main():
    data = sys.stdin.read().split()
    r, cap = int(data[0]), int(data[1])
    pos = 2
    sums = []
    for _ in range(r):
        kind, k = data[pos], int(data[pos + 1])
        pos += 2
        step = 12 if kind == "D" else 1
        sums.append(sum(min(int(x) * step, cap) for x in data[pos:pos + k]))
        pos += k
    for s in sums:
        print(s)
    print(sums.index(max(sums)) + 1)


main()
