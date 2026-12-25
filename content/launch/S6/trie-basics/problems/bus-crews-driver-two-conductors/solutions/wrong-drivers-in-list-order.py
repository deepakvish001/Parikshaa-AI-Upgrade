import sys


def best_crew_score(drivers, conductors):
    nxt = [{}]
    count = [[0], [0]]
    for side, codes in enumerate((drivers, conductors)):
        for code in codes:
            node = 0
            for ch in code:
                if ch not in nxt[node]:
                    nxt[node][ch] = len(nxt)
                    nxt.append({})
                    count[0].append(0)
                    count[1].append(0)
                node = nxt[node][ch]
                count[side][node] += 1
    left = count[1]
    total = 0
    for code in drivers:
        node, path = 0, [0]
        for ch in code:
            node = nxt[node][ch]
            path.append(node)
        depth = len(path) - 1
        while depth and left[path[depth]] < 2:
            depth -= 1
        total += depth
        if depth:
            # take the two conductors from the deepest branch that holds them
            taken = 2
            node = path[depth]
            trail = path[:depth + 1]
            while True:
                best = max(nxt[node].values(), key=lambda c: left[c], default=None)
                if best is None or left[best] < 2:
                    break
                node = best
                trail.append(node)
            for t in trail:
                left[t] -= taken
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(best_crew_score(data[2:2 + n], data[2 + n:]))


main()
