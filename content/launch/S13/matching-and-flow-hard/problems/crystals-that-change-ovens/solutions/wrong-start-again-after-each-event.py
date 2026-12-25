import sys


def main():
    lines = sys.stdin.read().split("\n")
    m, q = map(int, lines[0].split())
    places = list(map(int, lines[1].split()))
    crystals = []
    for i in range(q):
        event = list(map(int, lines[2 + i].split()))
        if event[0] == 1:
            crystals.append(event[1:])
        else:
            places[event[1] - 1] += 1
        room = tuple(min(p, len(crystals)) for p in places)
        table = {room: 0}
        for price in crystals:
            new = {}
            for state, cost in table.items():
                x = cost + price[0]
                if state not in new or x < new[state]:
                    new[state] = x
                for j in range(m):
                    if state[j] > 0:
                        nxt = state[:j] + (state[j] - 1,) + state[j + 1:]
                        x = cost + price[j + 1]
                        if nxt not in new or x < new[nxt]:
                            new[nxt] = x
            table = new
        print(min(table.values()))


main()
