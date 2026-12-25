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
    total = 0
    for node in range(1, len(nxt)):
        total += min(count[0][node], count[1][node] // 2)  # viz: node
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(best_crew_score(data[2:2 + n], data[2 + n:]))


main()
