import sys


def smallest_order(n, marks):
    # Return the smallest permutation of 1..n that fits the marks.
    out = []
    hold = []
    for i in range(1, n + 1):
        hold.append(i)  # viz: push
        if i == n or marks[i - 1] == "R":
            while hold:
                out.append(hold.pop())
    return out


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = data[1] if n > 1 else ""
    print(*smallest_order(n, marks))


main()
