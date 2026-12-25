import sys


def main():
    data = sys.stdin.read().split()
    n, a, b = int(data[0]), int(data[1]), int(data[2])
    jersey = [0] + [int(x) for x in data[3::3]]
    left = [0] + [int(x) for x in data[4::3]]
    right = [0] + [int(x) for x in data[5::3]]
    best, best_depth = -1, -1
    order = [(1, 0)]
    for player, depth in order:
        for child in (left[player], right[player]):
            if child:
                order.append((child, depth + 1))
    for player, depth in order:
        below = set()
        stack = [player]
        while stack:
            at = stack.pop()
            below.add(jersey[at])
            if left[at]:
                stack.append(left[at])
            if right[at]:
                stack.append(right[at])
        if a in below and b in below and depth > best_depth:
            best, best_depth = jersey[player], depth
    print(best)


main()
