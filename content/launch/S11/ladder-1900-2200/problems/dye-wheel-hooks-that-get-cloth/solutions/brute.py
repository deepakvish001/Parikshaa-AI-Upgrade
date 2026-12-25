import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    used = set([0])
    for s in data[2:]:
        at = int(s) % m
        while at != 0:
            used.add(at)
            at = (at + int(s)) % m
    print(len(used))


main()
