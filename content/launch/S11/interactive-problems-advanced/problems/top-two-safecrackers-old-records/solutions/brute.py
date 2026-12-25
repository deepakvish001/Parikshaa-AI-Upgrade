import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[2:2 + n]]
    victims = {i: [] for i in range(1, n + 1)}
    at = n + 1
    for i in range(1, n + 1):
        for _ in range(c[i - 1]):
            victims[i].append(at)
            at += 1
    champion = 1
    for i in range(2, n + 1):
        loser = min(champion, i)
        champion = max(champion, i)
        victims[champion].append(loser)
    left = victims[champion]
    print("proved" if champion and left else "not proved")


main()
