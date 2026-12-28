import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        v, miss = int(data[at]), int(data[at + 1])
        pieces = data[at + 2:at + 2 + v]
        scores = [int(x) for x in data[at + 2 + v:at + 2 + 2 * v]]
        name = data[at + 2 + 2 * v]
        at += 3 + 2 * v
        usable = [(p, k, s) for k, (p, s) in enumerate(zip(pieces, scores))]
        usable += [(c, -1, miss) for c in sorted(set(name)) if c not in pieces]
        done = []

        def grow(place, total, sizes, ids):
            if place == len(name):
                done.append((total, -len(ids), sizes, ids))
                return
            for p, k, s in usable:
                if name[place:place + len(p)] == p:
                    grow(place + len(p), total + s, sizes + [len(p)], ids + [k])

        grow(0, 0, [], [])
        total, _, _, ids = max(done)
        print(total, len(ids), *ids)


main()
