import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    now = [c == "1" for c in data[2]]
    w = list(map(int, data[3:]))
    for k in range(1, n + 1):
        for chosen in combinations(range(n), k):
            new = now[:]
            for i in chosen:
                new[i] = not new[i]
            if all(new[abs(w[j]) - 1] == (w[j] > 0) or new[abs(w[j + 1]) - 1] == (w[j + 1] > 0) for j in range(0, 2 * m, 2)):
                print(k)
                print(*[i + 1 for i in chosen])
                return
    print(0)


main()
