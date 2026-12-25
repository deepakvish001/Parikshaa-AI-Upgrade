import sys


def main():
    data = sys.stdin.read().split()
    window, q = int(data[0]), int(data[1])
    seen = []
    at = 2
    for _ in range(q):
        kind, t = data[at], int(data[at + 1])
        at += 2
        if kind == "E":
            seen.append((t, int(data[at])))
            at += 1
        else:
            print(sum([p for s, p in seen if s > t - window]))


main()
