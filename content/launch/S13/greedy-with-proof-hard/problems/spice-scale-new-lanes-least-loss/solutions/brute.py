import sys


def solve(lanes):
    start = tuple([0] * len(lanes))
    layer = {start: (0, 0)}  # positions -> (minutes so far, least loss)
    for _ in range(sum(len(lane) for lane in lanes)):
        new = {}
        for at, (clock, loss) in layer.items():
            for x, lane in enumerate(lanes):
                if at[x] < len(lane):
                    t, w = lane[at[x]]
                    to = at[:x] + (at[x] + 1,) + at[x + 1:]
                    value = loss + (clock + t) * w
                    if to not in new or value < new[to][1]:
                        new[to] = (clock + t, value)
        layer = new
    return list(layer.values())[0][1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, p, lanes = data[0], 1, []
    for _ in range(k):
        m = data[p]
        lanes.append([(data[p + 1 + 2 * j], data[p + 2 + 2 * j]) for j in range(m)])
        p += 1 + 2 * m
        print(solve(lanes))


main()
