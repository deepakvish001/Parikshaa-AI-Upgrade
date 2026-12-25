import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        rows = [data[pos + 3 * i:pos + 3 * i + 3] for i in range(n)]
        pos += 3 * n
        print("bus route seats")
        for i in range(k):
            for row in rows:
                if row[0] == data[pos + i]:
                    print(i, row[0], row[1], row[2])
        pos += k


main()
