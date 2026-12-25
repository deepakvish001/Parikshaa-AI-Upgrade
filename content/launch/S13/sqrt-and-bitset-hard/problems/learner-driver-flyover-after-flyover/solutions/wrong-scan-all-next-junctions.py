import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    road = data[1:]
    total = missing = 0
    for s in range(n):
        dist = {(s, False): 0}
        queue = [(s, False)]
        best = {}
        for u, flew in queue:
            for v in range(n):
                kind = road[u][v]
                if kind == "." or (kind == "F" and flew):
                    continue
                state = (v, kind == "F")
                if state not in dist:
                    dist[state] = dist[(u, flew)] + 1
                    best.setdefault(v, dist[state])
                    queue.append(state)
        for t in range(n):
            if t != s:
                if t in best:
                    total += best[t]
                else:
                    missing += 1
    print(total, missing)


main()
