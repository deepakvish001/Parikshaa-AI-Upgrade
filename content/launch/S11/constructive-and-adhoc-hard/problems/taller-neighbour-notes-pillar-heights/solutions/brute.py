import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        b = data[at + 1:at + 1 + n]
        at += 1 + n
        answer = "-1"
        for p in itertools.permutations(range(1, n + 1)):
            if all(max(p[j] for j in (i - 1, i + 1) if 0 <= j < n) == b[i] for i in range(n)):
                answer = " ".join(map(str, p))
                break
        print(answer)


import itertools

main()
