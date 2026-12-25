import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[0], data[1], data[2]
    colour = data[3:3 + n]
    total, last, blocks = 0, 0, 0
    for i in range(n):
        c = colour[i]
        if not c:
            row = data[3 + n + i * m:3 + n + (i + 1) * m]
            price = min(row)
            c = last if last and row[last - 1] == price else row.index(price) + 1
            total += price
        blocks += c != last
        last = c
    print(total if blocks == t else -1)


main()
