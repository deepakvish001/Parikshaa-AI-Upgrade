import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    e = list(zip(map(int, data[2::3]), map(int, data[3::3]), map(int, data[4::3])))
    choice = {}
    for r in range(1, n + 1):
        offers = [(w, v) for u, v, w in e if u == r] + [(w, u) for u, v, w in e if v == r]
        if offers:
            choice[r] = min(offers)[1]
    print(len({frozenset((r, c)) for r, c in choice.items() if choice.get(c) == r}))


main()
