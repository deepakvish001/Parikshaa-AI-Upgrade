import sys


def cups_left(a):
    runs = []
    for v in a:
        if runs and runs[-1][0] == v:
            runs[-1][1] += 1  # viz: grow
        else:
            runs.append([v, 1])  # viz: new
        if runs[-1][1] == v:
            runs.pop()  # viz: clear
    return [v for v, c in runs for _ in range(c)]


def main():
    data = sys.stdin.read().split()
    left = cups_left([int(x) for x in data[1:]])
    print(len(left))
    if left:
        print(*left)


main()
