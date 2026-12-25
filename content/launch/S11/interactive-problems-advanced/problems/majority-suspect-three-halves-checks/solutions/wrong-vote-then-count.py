import sys


NAMES = []
STATE = [0, 0]


def same(i, j):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    return NAMES[i - 1] == NAMES[j - 1]


def find_tip(n):
    best, score = 1, 0
    for tip in range(1, n + 1):
        if score == 0:
            best, score = tip, 1
        elif same(tip, best):
            score += 1
        else:
            score -= 1
    total = 1 + sum(1 for tip in range(1, n + 1) if tip != best and same(tip, best))
    return best if 2 * total > n else -1
    line = []
    spare = []
    for tip in range(1, n + 1):
        if line and same(tip, line[-1]):
            spare.append(tip)  # viz: keep
        else:
            line.append(tip)
            if spare:
                line.append(spare.pop())  # viz: fill
    candidate = line[-1]
    while line:
        last = line.pop()
        if last == candidate or same(last, candidate):  # viz: back
            if line:
                line.pop()
            else:
                spare.append(last)
        else:
            if not spare:
                return -1
            spare.pop()
    return candidate if spare else -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    NAMES.extend(data[1:n + 1])
    STATE[1] = 3 * n // 2
    tip = find_tip(n)
    if tip == -1:
        print(-1)
    elif 1 <= tip <= n:
        print(NAMES[tip - 1])
    else:
        print("no such tip")


main()
