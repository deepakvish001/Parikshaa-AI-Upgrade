import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    age = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:]]
    gen = [0] * (n + 1)
    for i in range(2, n + 1):
        gen[i] = gen[up[i]] + 1
    best = -1
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if gen[a] == gen[b] and up[a] != up[b]:
                d = abs(age[a] - age[b])
                if best < 0 or d < best:
                    best = d
    print(best)


main()
