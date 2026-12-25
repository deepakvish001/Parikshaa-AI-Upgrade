import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    y = [int(v) for v in data[1:n + 1]]
    z = [int(v) for v in data[n + 1:]]
    total = 0
    for plan in itertools.permutations(range(1, n + 1)):
        if all(plan[i] != y[i] and plan[i] != z[i] for i in range(n)):
            total += 1
    print(total % 998244353)


import itertools

main()
