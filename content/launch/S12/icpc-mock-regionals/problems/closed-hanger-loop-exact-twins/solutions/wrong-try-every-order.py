import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    frames = [i + 1 for i in range(m) for _ in range(int(data[2 + i]))]
    for loop in permutations(frames):
        if sum(loop[i] == loop[i - 1] for i in range(len(loop))) == k:
            print(*loop)
            return
    print(-1)


main()
