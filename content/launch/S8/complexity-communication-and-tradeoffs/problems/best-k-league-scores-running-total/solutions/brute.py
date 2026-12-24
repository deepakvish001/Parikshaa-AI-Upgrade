import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    seen = []
    out = []
    for score in data[2:]:
        seen.append(score)
        out.append(sum(sorted(seen, reverse=True)[:k]))
    print(*out)


main()
