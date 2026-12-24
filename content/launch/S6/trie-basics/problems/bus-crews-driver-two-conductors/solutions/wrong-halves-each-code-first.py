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
    pairs = [0] * len(nxt)
    total = 0
    for node in range(len(nxt) - 1, 0, -1):
        if not nxt[node]:
            pairs[node] = count[1][node] // 2
        else:
            pairs[node] = sum(pairs[c] for c in nxt[node].values())
        total += min(count[0][node], pairs[node])
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(best_crew_score(data[2:2 + n], data[2 + n:]))


main()
