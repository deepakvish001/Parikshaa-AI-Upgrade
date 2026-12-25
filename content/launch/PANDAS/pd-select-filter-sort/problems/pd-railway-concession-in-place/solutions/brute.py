import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    for _ in range(data[0]):
        n, off, limit = data[pos], data[pos + 1], data[pos + 2]
        pos += 3
        out = []
        for _ in range(n):
            age, fare = data[pos], data[pos + 1]
            pos += 2
            mark = "CHECK" if fare >= limit else "-"
            if age >= 60:
                fare = max(fare - off, 0)
            out.append(f"{fare}:{mark}")
        print(" ".join(out))


main()
