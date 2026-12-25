import sys


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:]]
    b = h[:]
    changed = True
    while changed:
        changed = False
        for i in range(n - 1):
            if b[i] - b[i + 1] > down:
                b[i + 1] = b[i] - down
                changed = True
            if b[i + 1] - b[i] > up:
                b[i] = b[i + 1] - up
                changed = True
    print(sum(b) - sum(h))


main()
