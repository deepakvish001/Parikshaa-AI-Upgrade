import sys


def fewest_cards(goal, cards):
    # goal and every card are lists of holes counted from 1. Return (cards used, ways), or (-1, 0).
    t = len(goal)

    def spread(start, part):
        states = {start: (0, 1)}
        for p in part:
            up = bytearray(range(256))
            down = bytearray(range(256))
            for h in range(t):
                up[h] = p[h] - 1
                down[p[h] - 1] = h
            up, down = bytes(up), bytes(down)
            after = dict(states)  # viz: card
            for state, (used, ways) in states.items():
                used += 1
                for table in (up, down):
                    moved = state.translate(table)
                    old = after.get(moved)
                    if old is None or used < old[0]:
                        after[moved] = (used, ways)
                    elif used == old[0]:
                        after[moved] = (used, old[1] + ways)
            states = after
        return states

    half = len(cards) // 2
    first = spread(bytes(range(t)), cards[:half])
    second = spread(bytes(g - 1 for g in goal), cards[half:][::-1])
    best, total = -1, 0
    for state, (used, ways) in first.items():
        other = second.get(state)
        if other is None:
            continue
        need = used + other[0]
        if best < 0 or need < best:
            best, total = need, 0
        if need == best:
            total += ways + other[1] - 1
    return best, total


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    goal = [int(x) for x in data[2:2 + t]]
    cards = [[int(x) for x in data[2 + t + i * t:2 + t + (i + 1) * t]] for i in range(n)]
    best, ways = fewest_cards(goal, cards)
    if best < 0:
        print(-1)
    else:
        print(best, ways)


main()
