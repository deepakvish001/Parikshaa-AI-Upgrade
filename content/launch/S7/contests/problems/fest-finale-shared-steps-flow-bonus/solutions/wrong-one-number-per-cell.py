import sys


def main():
    data = sys.stdin.read().split()
    d, a, b = int(data[0]), data[1], data[2]
    m = len(b)
    prev = [(0, False)] * (m + 1)
    for x in a:
        cur = [(0, False)] * (m + 1)
        for j in range(1, m + 1):
            best = (max(prev[j][0], cur[j - 1][0]), False)
            if x == b[j - 1]:
                score, matched = prev[j - 1]
                take = score + 1 + (d if matched else 0)
                if take >= best[0]:
                    best = (take, True)
            cur[j] = best
        prev = cur
    print(prev[m][0])


main()
