import sys


def factor_ways(n):
    # Return a list of plans; each plan is a list of numbers from small to large.
    ways = []
    path = []

    def go(rest, low):
        f = low
        while f * f <= rest:
            if rest % f == 0:
                path.append(f)  # viz: take
                go(rest // f, f)
                ways.append(path + [rest // f])  # viz: way
                path.pop()
            f += 1

    go(n, 2)
    return ways


def main():
    n = int(sys.stdin.readline())
    ways = factor_ways(n)
    print(len(ways))
    for line in sorted(" ".join(map(str, w)) for w in ways):
        print(line)


main()
