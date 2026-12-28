import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, K, gate = (int(x) for x in data[at:at + 4])
        at += 4
        sizes = [int(x) for x in data[at:at + V - 1]]
        at += V - 1
        rating, champion, champions = [1000.0], 0, []
        for v in range(1, V):
            rating.append(rating[champion])
            old = list(rating)
            for _ in range(sizes[v - 1]):
                a, b, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
                at += 3
                power = (old[b] - old[a]) / 400
                expected = 0.0 if power > 300 else 1 / (1 + 10 ** power)
                change = K * (r / 2 - expected)
                rating[a] += change
                rating[b] -= change
            if rating[v] >= rating[champion] + gate - 1e-9:
                champion = v
            champions.append(champion)
        print(" ".join("%.6f" % x for x in rating))
        print(" ".join(map(str, champions)))


main()
