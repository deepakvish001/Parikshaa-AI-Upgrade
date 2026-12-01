import sys


def stable_three_way(a, x):
    # Split a around the value x: first every card < x, then every card == x, then every card > x.
    # Inside each group the cards keep the order they had in a (a stable split), so we use three new lists.
    less, equal, greater = [], [], []
    for i in range(len(a)):
        v = a[i]
        if v < x:
            less.append(v)  # viz: less
        elif v == x:
            equal.append(v)  # viz: equal
        else:
            greater.append(v)  # viz: greater
    # The three group sizes; the equal group can be empty when x is not in a.
    cnt = [len(less), len(equal), len(greater)]
    return less + equal + greater, cnt


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    res, cnt = stable_three_way(a, x)
    sys.stdout.write(" ".join(map(str, res)) + "\n" + " ".join(map(str, cnt)) + "\n")


main()
