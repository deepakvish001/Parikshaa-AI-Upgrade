import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    previous = data[2:2 + m]
    for i in range(1, n):
        row = data[2 + i * m:2 + (i + 1) * m]
        current = []
        for j in range(m):
            low = None
            for k in range(m):
                if k != j and (low is None or previous[k] < low):
                    low = previous[k]
            current.append(row[j] + low)
        previous = current
    print(min(previous))


main()
