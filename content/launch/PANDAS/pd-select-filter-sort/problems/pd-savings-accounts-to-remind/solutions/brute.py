import sys


def main():
    words = sys.stdin.read().split()
    stream = iter(words)
    for _ in range(int(next(stream))):
        n = int(next(stream))
        closed = next(stream)
        low = int(next(stream))
        limit = int(next(stream))
        letters = []
        for _ in range(n):
            acc, scheme = next(stream), next(stream)
            balance, idle = int(next(stream)), int(next(stream))
            if scheme == closed:
                continue
            if balance == 0:
                letters.append(acc)
            elif balance < low and idle > limit:
                letters.append(acc)
        print(" ".join(letters) if letters else "NONE")


main()
