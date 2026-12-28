import sys


def weights(stalls, chosen):
    return [min(sum((a - b) ** 2 for a, b in zip(s, stalls[c])) for c in chosen) for s in stalls]


def first_depots(stalls, k, u):
    chosen = [u[0] * len(stalls) // 10000]
    for j in range(1, k):
        w = weights(stalls, chosen)
        total = sum(w)
        if total == 0:
            i = 0
            while i in chosen:
                i += 1
        else:
            i, run = 0, w[0]
            while run * 10000 <= u[j] * total:
                i += 1
                run += w[i]
        chosen.append(i)
    return chosen, sum(weights(stalls, chosen))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k = data[at:at + 3]
        at += 3
        stalls = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        chosen, left = first_depots(stalls, k, data[at:at + k])
        at += k
        print(*chosen)
        print(left)


main()
