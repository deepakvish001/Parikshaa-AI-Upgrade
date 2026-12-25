import sys


def plant_levels(n, tags):
    # Return a list: the level of each sapling, 0 for a repeat.
    left, right = [-1] * n, [-1] * n
    levels = []
    for i, t in enumerate(tags):
        level = 1
        if i:
            node = 0
            while tags[node] != t:
                side = left if t < tags[node] else right
                level += 1
                if side[node] == -1:
                    side[node] = i
                    break
                node = side[node]
            else:
                level = 0
        levels.append(level)  # viz: plant
    return levels


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tags = [int(x) for x in data[1:]]
    print(*plant_levels(n, tags))


main()
