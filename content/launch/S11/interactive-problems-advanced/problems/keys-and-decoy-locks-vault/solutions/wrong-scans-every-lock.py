import sys
import random

KEYS = []
LOCKS = []
STATE = [0, 0]


def ask(i, j):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    a, b = KEYS[i - 1], LOCKS[j - 1]
    return (a > b) - (a < b)


def match_keys(n, m):
    rng = random.Random(20260)
    answer = [0] * n
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if ask(i, j) == 0:
                answer[i - 1] = j
                break
    return answer
    work = []
    while work:
        keys, locks = work.pop()
        if not keys:
            continue
        pivot = keys[rng.randrange(len(keys))]
        small_locks, big_locks = [], []
        partner = 0
        for j in locks:
            r = ask(pivot, j)
            if r > 0:
                small_locks.append(j)
            elif r < 0:
                big_locks.append(j)
            else:
                partner = j
        answer[pivot - 1] = partner  # viz: pair
        small_keys, big_keys = [], []
        for i in keys:
            if i != pivot:
                if ask(i, partner) < 0:
                    small_keys.append(i)
                else:
                    big_keys.append(i)
        work.append((small_keys, small_locks))
        work.append((big_keys, big_locks))  # viz: split
    return answer


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    KEYS.extend(int(x) for x in data[2:2 + n])
    LOCKS.extend(int(x) for x in data[2 + n:2 + n + m])
    STATE[1] = 3 * (n + m) * n.bit_length()
    print(*match_keys(n, m))


main()
