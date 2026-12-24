import sys


def mutual_pairs(n, a, b, w):
    # corridor i joins a[i] and b[i] with length w[i]. Return the number of partner pairs.
    far = (10**10, 0)
    best = [far] * (n + 1)
    for u, v, d in zip(a, b, w):
        best[u] = min(best[u], (d, v))
        best[v] = min(best[v], (d, u))  # viz: offer
    pairs = 0
    for u in range(1, n + 1):
        v = best[u][1]
        if v > 0 and best[v][1] == u:
            pairs += 1
    return pairs


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::3]]
    b = [int(x) for x in data[3::3]]
    w = [int(x) for x in data[4::3]]
    print(mutual_pairs(n, a, b, w))


main()
