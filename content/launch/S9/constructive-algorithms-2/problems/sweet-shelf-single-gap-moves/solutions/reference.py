import sys


def tidy_shelf(n, shelf):
    # shelf[i] is the box in place i (1-based, 0 = empty). Return the places to pick from, in order.
    pos = [0] * n
    for i in range(1, n + 1):
        pos[shelf[i]] = i
    moves = []
    gap = pos[0]

    def take(place):
        nonlocal gap
        box = shelf[place]
        moves.append(place)
        shelf[gap] = box
        pos[box] = gap
        shelf[place] = 0
        gap = place

    while gap != n:
        take(pos[gap])  # viz: home
    for i in range(1, n):
        if shelf[i] != i:
            take(i)  # viz: park
            while gap != n:
                take(pos[gap])  # viz: chain
    return moves


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    shelf = [0] + [int(x) for x in data[1:]]
    moves = tidy_shelf(n, shelf)
    print(len(moves))
    if moves:
        print(*moves)


main()
