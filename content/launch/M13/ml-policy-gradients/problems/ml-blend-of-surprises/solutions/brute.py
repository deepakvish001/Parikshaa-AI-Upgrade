import sys


def blend(rewards, values, tail, ends, gamma, lam):
    T, N = len(rewards), len(rewards[0])
    praise = [[0.0] * N for _ in range(T)]
    for i in range(N):
        for t in range(T):
            weight = 1.0
            for u in range(t, T):
                kind, stood = ends.get((u, i), (0, 0.0))
                if kind in (1, 3):
                    follows = 0.0
                elif kind == 2:
                    follows = stood
                elif u == T - 1:
                    follows = tail[i]
                else:
                    follows = values[u + 1][i]
                praise[t][i] += weight * (rewards[u][i] + gamma * follows - values[u][i])
                weight *= gamma * lam
                if kind:
                    break
    means = [sum(praise[t][i] + values[t][i] for t in range(T)) / T for i in range(N)]
    return praise, means


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, N = int(data[at]), int(data[at + 1])
        gamma, lam = float(data[at + 2]), float(data[at + 3])
        at += 4
        rows = []
        for _ in range(2 * T + 1):
            rows.append([float(x) for x in data[at:at + N]])
            at += N
        m = int(data[at])
        at += 1
        ends = {}
        for _ in range(m):
            ends[(int(data[at]), int(data[at + 1]))] = (int(data[at + 2]), float(data[at + 3]))
            at += 4
        praise, means = blend(rows[:T], rows[T:2 * T], rows[2 * T], ends, gamma, lam)
        for row in praise + [means]:
            print(" ".join("%.7f" % x for x in row))


main()
