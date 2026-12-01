import sys

# Simplest correct idea that does not trust any greedy: build the graph "raider i can beat defender j"
# (r[i] > d[j]) and find a maximum matching with augmenting paths. Every raider plays exactly 1 defender,
# and the matched pairs are the wins; unmatched raiders play the unmatched defenders and lose.


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    r = [int(x) for x in data[1:1 + n]]
    d = [int(x) for x in data[1 + n:1 + 2 * n]]
    owner = [-1] * n   # owner[j]: the raider matched to defender j

    def augment(i, seen):
        for j in range(n):
            if r[i] > d[j] and not seen[j]:
                seen[j] = True
                if owner[j] == -1 or augment(owner[j], seen):
                    owner[j] = i
                    return True
        return False

    sys.setrecursionlimit(10000)
    wins = 0
    for i in range(n):
        if augment(i, [False] * n):
            wins += 1
    print(wins)


main()
