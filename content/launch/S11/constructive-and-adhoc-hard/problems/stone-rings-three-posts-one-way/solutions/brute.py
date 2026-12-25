import sys


def solve(s, t):
    start = tuple('ABC'.index(c) for c in s)
    goal = tuple('ABC'.index(c) for c in t)
    seen = {start}
    layer = [start]
    moves = 0
    while goal not in seen:
        later = []
        for state in layer:
            for post in range(3):
                if post not in state:
                    continue
                ring = state.index(post)
                to = (post + 1) % 3
                if to in state[:ring]:
                    continue
                new = state[:ring] + (to,) + state[ring + 1:]
                if new not in seen:
                    seen.add(new)
                    later.append(new)
        layer = later
        moves += 1
    return moves % 1000000007


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(solve(data[1 + 2 * i], data[2 + 2 * i]))


main()
