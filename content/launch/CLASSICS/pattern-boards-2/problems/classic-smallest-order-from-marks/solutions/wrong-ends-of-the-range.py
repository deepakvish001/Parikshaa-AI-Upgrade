import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = data[1] if n > 1 else ""
    low, high, out = 1, n, []
    for mark in marks:
        if mark == "R":
            out.append(low)
            low += 1
        else:
            out.append(high)
            high -= 1
    out.append(low)
    print(*out)


main()
