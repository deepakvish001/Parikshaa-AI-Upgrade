import sys


def main():
    data = sys.stdin.read().split()
    seen = []
    runs = []
    for books in map(int, data[1:]):
        seen.append(books)
        run = 0
        at = len(seen) - 1
        while at >= 0 and seen[at] <= books:
            run += 1
            at -= 1
        runs.append(run)
    print(*runs)


main()
