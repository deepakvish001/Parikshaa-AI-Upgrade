import sys
from itertools import combinations


def main():
    n, k = map(int, sys.stdin.readline().split())
    pins = sys.stdin.readline().strip()
    start = [1 if c == "U" else 0 for c in pins]
    for taps in range(n + 1):
        for chosen in combinations(range(n), taps):
            now = start[:]
            for i in chosen:
                now[i] ^= 1
            if all(len({now[(i + j) % n] for j in range(k)}) == 2 for i in range(n)):
                print(taps)
                return
    print(-1)


main()
