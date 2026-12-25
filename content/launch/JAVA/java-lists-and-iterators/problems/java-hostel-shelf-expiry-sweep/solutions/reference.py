import sys


def main():
    it = iter(sys.stdin.read().split())
    shelf = []
    for _ in range(int(next(it))):
        op = next(it)
        x = int(next(it))
        if op == "A":
            shelf.append(x)
        else:
            kept = [d for d in shelf if d >= x]
            print(len(shelf) - len(kept))
            shelf = kept
    print(" ".join(str(v) for v in shelf) or "empty")


main()
