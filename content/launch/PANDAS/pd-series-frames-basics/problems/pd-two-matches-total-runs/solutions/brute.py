import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        rows = [(data[pos + 2 * i], int(data[pos + 2 * i + 1])) for i in range(a + b)]
        pos += 2 * (a + b)
        out = []
        for name in data[pos:pos + k]:
            found = [r for who, r in rows if who == name]
            out.append(sum(found) if found else -1)
        pos += k
        print(*out)


main()
