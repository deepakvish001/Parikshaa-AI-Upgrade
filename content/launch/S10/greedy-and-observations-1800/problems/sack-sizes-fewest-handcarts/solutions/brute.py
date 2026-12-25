import sys
from itertools import combinations


def place(sacks, at, room):
    if at == len(sacks):
        return True
    tried = set()
    for b in range(len(room)):
        if room[b] >= sacks[at] and room[b] not in tried:
            tried.add(room[b])
            room[b] -= sacks[at]
            done = place(sacks, at + 1, room)
            room[b] += sacks[at]
            if done:
                return True
    return False


def fewest(cap, sacks, limit):
    for size in range(len(cap) + 1):
        for group in combinations(cap, size):
            if place(sacks, 0, list(group) * min(limit, len(sacks) + 1)):
                return size
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, q = data[0], data[1], data[2]
    cap = data[3:3 + n]
    cnt = data[3 + n:3 + n + k]
    sacks = []
    for j in range(k - 1, -1, -1):
        sacks.extend([2 ** j] * cnt[j])
    print(*[fewest(cap, sacks, limit) for limit in data[3 + n + k:]])


main()
