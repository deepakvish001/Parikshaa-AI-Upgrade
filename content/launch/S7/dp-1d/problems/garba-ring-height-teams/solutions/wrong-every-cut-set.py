import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:]]
    best = -1
    for mask in range(1, 1 << n):
        cuts = [i for i in range(n) if mask >> i & 1]
        total = 0
        for a in range(len(cuts)):
            start = cuts[a]
            size = (cuts[(a + 1) % len(cuts)] - start) % n or n
            if size < 2 or size > k:
                break
            team = [h[(start + j) % n] for j in range(size)]
            total += max(team) - min(team)
        else:
            if best < 0 or total < best:
                best = total
    print(best)


main()
