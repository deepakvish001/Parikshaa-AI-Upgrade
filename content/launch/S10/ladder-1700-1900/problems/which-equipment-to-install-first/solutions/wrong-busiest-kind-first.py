import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    contracts = []
    weight = [0] * n
    for j in range(m):
        p = int(data[2 + n + 2 * j])
        need = [i for i in range(n) if data[3 + n + 2 * j][i] == "1"]
        contracts.append((p, need))
        for i in need:
            weight[i] += p
    done = [0] * n
    day = 0
    for i in sorted(range(n), key=lambda i: -weight[i] / t[i]):
        day += t[i]
        done[i] = day
    print(sum(p * max(done[i] for i in need) for p, need in contracts))


main()
