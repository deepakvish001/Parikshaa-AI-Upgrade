import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    path = [1]
    diary = [1]
    been = {1}
    while path:
        here = path[-1]
        options = []
        for i in range(m):
            a, b = data[2 + 2 * i], data[3 + 2 * i]
            if a == here and b not in been:
                options.append(b)
            if b == here and a not in been:
                options.append(a)
        if options:
            step = min(options)
            been.add(step)
            diary.append(step)
            path.append(step)
        else:
            path.pop()
    print(*diary)


main()
