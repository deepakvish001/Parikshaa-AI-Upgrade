import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    row = [int(x) for x in data[1:n + 1]]
    score = [0] * n
    for start in range(n):
        low = row[start]
        for end in range(start, n):
            if row[end] < low:
                low = row[end]
            if low > score[end - start]:
                score[end - start] = low
    print(*score)


main()
