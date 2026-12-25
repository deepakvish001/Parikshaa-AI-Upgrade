import sys


def main():
    from itertools import permutations
    data = sys.stdin.read().split()
    n = int(data[0])
    beat = data[1:]
    for rest in permutations(range(1, n)):
        order = (0,) + rest
        if all(beat[order[i - 1]][order[i]] == "1" for i in range(n)):
            print(*[v + 1 for v in order])
            return
    print(-1)


main()
