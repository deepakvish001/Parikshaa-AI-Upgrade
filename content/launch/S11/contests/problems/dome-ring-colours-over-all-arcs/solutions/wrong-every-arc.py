import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = data[1:]
    total = 0
    for start in range(n):
        seen = set()
        for length in range(n):
            seen.add(c[(start + length) % n])
            total += len(seen)
    print(total)


main()
