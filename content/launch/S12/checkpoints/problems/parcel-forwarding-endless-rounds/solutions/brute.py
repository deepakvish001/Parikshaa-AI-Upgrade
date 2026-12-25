import sys


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n, k = int(data[1 + 2 * case]), int(data[2 + 2 * case])
        rounds = set()
        worst = 0
        for start in range(n):
            seen = {}
            path = []
            x = start
            while x not in seen:
                seen[x] = len(path)
                path.append(x)
                x = k * x % n
            worst = max(worst, seen[x])
            rounds.add(min(path[seen[x]:]))
        print(len(rounds), worst)


main()
