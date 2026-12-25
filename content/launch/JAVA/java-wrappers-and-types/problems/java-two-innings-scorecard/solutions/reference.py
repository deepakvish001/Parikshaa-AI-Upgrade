import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        x, y = data[1 + 2 * i], data[2 + 2 * i]
        missing = [x, y].count("-")
        if missing == 2:
            word = "NONE"
        elif missing == 1:
            word = "ONE"
        else:
            d = int(y) - int(x)
            word = "SAME" if d == 0 else "UP" if d > 0 else "DOWN"
        print(word, sum(int(t) for t in (x, y) if t != "-"))


main()
