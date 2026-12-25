import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        rows = []
        for _ in range(n):
            rows.append((data[pos], int(data[pos + 1])))
            pos += 2
        rows.sort(key=lambda r: -r[1])
        bar = rows[min(k, n) - 1][1]
        names = [name for name, u in rows if u >= bar]
        print(len(names), *names)


main()
