import sys


def patterns(values):
    made = {0}
    for v in values:
        made |= {m ^ v for m in made}
    return made


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        x, y = int(data[at]), int(data[at + 1])
        at += 2
        a = [int(s) for s in data[at:at + x]]
        at += x
        b = [int(s) for s in data[at:at + y]]
        at += y
        print(max(patterns(a) & patterns(b)))


main()
