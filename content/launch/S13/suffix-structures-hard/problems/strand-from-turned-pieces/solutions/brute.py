import sys


def main():
    data = sys.stdin.read().split()
    m, k, s, t = int(data[1]), int(data[2]), data[3], data[4]
    back = s[::-1]
    answer = 0
    for l in range(m):
        cost = {l: 0}
        for r in range(l + 1, m + 1):
            ways = [cost[c] + 1 for c in cost if t[c:r] in s or t[c:r] in back]
            if ways:
                cost[r] = min(ways)
                answer += cost[r] == k
    print(answer)


main()
