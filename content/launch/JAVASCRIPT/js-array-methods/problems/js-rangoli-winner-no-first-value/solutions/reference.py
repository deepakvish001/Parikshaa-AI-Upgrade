import sys


def main():
    import sys
    it = iter(sys.stdin.read().split())
    for _ in range(int(next(it))):
        best = None
        for _ in range(int(next(it))):
            name = next(it)
            score = int(next(it))
            if best is None or score > best[1]:
                best = (name, score)
        if best is None:
            print("no entry")
        else:
            print(best[0], best[1])
main()
