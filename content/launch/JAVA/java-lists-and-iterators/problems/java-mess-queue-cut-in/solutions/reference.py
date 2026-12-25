import sys


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    line = []
    for _ in range(q):
        op = next(it)
        if op == "J":
            line.append(next(it))
        elif op == "C":
            place = int(next(it))
            line.insert(place - 1, next(it))
        else:
            print(line.pop(0) if line else "-")
    print(" ".join(line) or "empty")


main()
