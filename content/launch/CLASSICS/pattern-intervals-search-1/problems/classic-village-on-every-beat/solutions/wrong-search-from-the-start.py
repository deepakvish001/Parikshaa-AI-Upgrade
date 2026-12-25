import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    rows = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    for x in rows[0]:
        if all(x in row for row in rows[1:]):
            print(x)
            return
    print(-1)


main()
