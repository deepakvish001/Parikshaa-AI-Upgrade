import sys
from itertools import permutations, product


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        score = {}
        for _ in range(2 ** k):
            score[data[at]] = int(data[at + 1])
            at += 2
        total = [0] * k
        orders = 0
        for order in permutations(range(k)):
            orders += 1
            now = ["0"] * k
            for j in order:
                before = score["".join(now)]
                now[j] = "1"
                total[j] += score["".join(now)] - before
        for j in range(k):
            gains = []
            for rest in product("01", repeat=k - 1):
                left, right = "".join(rest[:j]), "".join(rest[j:])
                gains.append(score[left + "1" + right] - score[left + "0" + right])
            both = int(max(gains) > 0 and min(gains) < 0)
            print("%.6f %.6f %.6f %.6f %d" % (gains[0], gains[-1], sum(gains) / len(gains), total[j] / orders, both))


main()
