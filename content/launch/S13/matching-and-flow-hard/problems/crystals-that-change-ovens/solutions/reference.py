import sys
from heapq import heappush, heappop


def oven_costs(m, places, events):
    # places: list of m numbers. events: [1, s, c1, ..., cm] or [2, j]. Return the list of prices.
    spots = m + 1  # spot 0 is the shelf
    room = [1 << 60] + places
    prices = []
    at = []
    heaps = [[[] for _ in range(spots)] for _ in range(spots)]
    pairs = [(heaps[x][y], x, y) for x in range(spots) for y in range(spots) if x != y]
    base = 1 << 30

    def put(who, x):
        at[who] = x
        price = prices[who]
        mine = price[x]
        for y in range(spots):
            if y != x:
                heappush(heaps[x][y], ((price[y] - mine + base) << 15) + who)

    total = 0
    answer = []
    for event in events:
        moves = []
        for heap, x, y in pairs:
            while heap and at[heap[0] & 32767] != x:
                heappop(heap)
            if heap:
                moves.append(((heap[0] >> 15) - base, x, y, heap[0] & 32767))
        came = [None] * spots
        if event[0] == 1:
            who = len(at)
            prices.append(event[1:])
            at.append(-1)
            dist = event[1:]
        else:
            who = -1
            room[event[1]] += 1
            dist = [0] * spots
        changed = True
        while changed:
            changed = False
            for w, x, y, mover in moves:
                if dist[x] + w < dist[y]:
                    dist[y] = dist[x] + w
                    came[y] = (x, mover)
                    changed = True
        if who >= 0:
            end = min((x for x in range(spots) if room[x] > 0), key=dist.__getitem__)
        else:
            end = event[1]
        total += dist[end]  # viz: event
        chain = []
        y = end
        while came[y] is not None:
            x, mover = came[y]
            chain.append((mover, y))
            y = x
        if who >= 0:
            chain.append((who, y))
            room[end] -= 1
        elif chain:
            room[end] -= 1
            room[y] += 1
        for mover, y in chain:
            put(mover, y)
        answer.append(total)
    return answer


def main():
    lines = sys.stdin.buffer.read().split(b"\n")
    m, q = map(int, lines[0].split())
    places = list(map(int, lines[1].split()))
    events = [list(map(int, lines[2 + i].split())) for i in range(q)]
    print("\n".join(map(str, oven_costs(m, places, events))))


main()
