import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    for j in range(q):
        x, last = int(data[2 + 2 * j]), int(data[3 + 2 * j])
        total = 0
        for s in range(1, last + 1):
            at = 0
            for _ in range(n):
                if at == x:
                    total += 1
                    break
                at = (at + s) % n
        print(total)


main()
