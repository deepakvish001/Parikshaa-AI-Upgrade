import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    can = data[1:1 + n]
    total = 0
    for p in permutations(range(n)):
        ok = True
        for i in range(n):
            if can[i][p[i]] == "0":
                ok = False
                break
        if not ok:
            continue
        crossings = 0
        for i in range(n):
            for k in range(i + 1, n):
                if p[i] > p[k]:
                    crossings += 1
        total += 1 if crossings % 2 == 0 else -1
    print(total % 998244353)


main()
