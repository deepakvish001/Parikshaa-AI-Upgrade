import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        nxt = [0] + [int(x) for x in data[pos + 3 : pos + 3 + n]]
        pos += 3 + n
        on_b = set()
        at = b
        while at and at not in on_b:
            on_b.add(at)
            at = nxt[at]
        on_a = set()
        at = a
        while at and at not in on_a and at not in on_b:
            on_a.add(at)
            at = nxt[at]
        print(at if at in on_b else 0)


main()
