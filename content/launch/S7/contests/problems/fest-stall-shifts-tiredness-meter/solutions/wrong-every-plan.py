import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    p = [int(x) for x in data[2:]]
    best = 0
    stack = [(0, 0, 0)]
    while stack:
        i, meter, money = stack.pop()
        if i == len(p):
            best = max(best, money)
            continue
        stack.append((i + 1, max(0, meter - 2), money))
        if meter < k:
            stack.append((i + 1, meter + 1, money + p[i]))
    print(best)


main()
