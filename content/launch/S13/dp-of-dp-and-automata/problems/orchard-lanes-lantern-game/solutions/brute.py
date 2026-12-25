import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r, t = data[:3]
    types, at = [], 3
    for _ in range(t):
        types.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    places = list(product(range(n - 1, -1, -1), repeat=r))
    answer = 0
    for signs in product(types, repeat=n * r):
        win = {}
        for place in places:
            good = False
            for lane in range(r):
                for j in signs[lane * n + place[lane]]:
                    if place[lane] + j < n:
                        moved = place[:lane] + (place[lane] + j,) + place[lane + 1:]
                        if not win[moved]:
                            good = True
            win[place] = good
        answer += win[(0,) * r]
    print(answer % 1000000007)


main()
