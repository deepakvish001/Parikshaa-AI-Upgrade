import sys


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[1]), int(data[2])
    loss, run = 0, None
    for i in range(n):
        a, s, e = int(data[3 * i + 3]), int(data[3 * i + 4]), int(data[3 * i + 5])
        run = a if run is None else min(run + up, max(run - down, a))
        loss += s * max(0, a - run) + e * max(0, run - a)
    print(loss)


main()
