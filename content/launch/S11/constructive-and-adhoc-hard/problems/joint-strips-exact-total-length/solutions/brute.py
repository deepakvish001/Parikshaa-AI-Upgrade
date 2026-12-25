import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, S = data[1 + 2 * q:3 + 2 * q]
        answer = "-1"
        for p in itertools.permutations(range(1, n + 1)):
            if sum(map(min, p, p[1:])) == S:
                answer = " ".join(map(str, p))
                break
        print(answer)


import itertools

main()
