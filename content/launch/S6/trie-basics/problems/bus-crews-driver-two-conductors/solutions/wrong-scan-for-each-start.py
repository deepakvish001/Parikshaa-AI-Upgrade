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
    starts = {code[:k] for code in drivers for k in range(1, len(code) + 1)}
    total = 0
    for start in starts:
        d = sum(1 for code in drivers if code.startswith(start))
        c = sum(1 for code in conductors if code.startswith(start))
        total += min(d, c // 2)
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(best_crew_score(data[2:2 + n], data[2 + n:]))


main()
