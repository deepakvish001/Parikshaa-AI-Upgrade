import sys


def main():
    w = sys.stdin.read().split()
    n, k, budget = int(w[0]), int(w[1]), int(w[2])
    names = w[3::2]
    costs = [int(x) for x in w[4::2]]
    found = []
    for mask in range(1 << n):
        picked = [i for i in range(n) if mask >> i & 1]
        if len(picked) == k and sum(costs[i] for i in picked) <= budget:
            found.append(picked)
    found.sort()
    print(len(found))
    for picked in found:
        print(*[names[i] for i in picked])


main()
