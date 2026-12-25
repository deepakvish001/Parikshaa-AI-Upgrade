import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        limit, g = next(it), next(it)
        bags = []
        for _ in range(g):
            for _ in range(next(it)):
                bags.append(next(it))
        light = [w for w in bags if not w > limit]
        print(len(bags), sum(light), len(bags) - len(light))


main()
