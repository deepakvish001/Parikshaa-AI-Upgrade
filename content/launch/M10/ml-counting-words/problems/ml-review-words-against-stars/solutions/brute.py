import sys


def telling_words(rows, happy, k):
    n = len(rows)
    found = []
    for w in range(len(rows[0])):
        box = [[0, 0], [0, 0]]
        for row, h in zip(rows, happy):
            box[0 if row[w] != "0" else 1][0 if h else 1] += 1
        down = [box[0][0] + box[1][0], box[0][1] + box[1][1]]
        across = [sum(box[0]), sum(box[1])]
        score, side = 0.0, 0
        if min(down + across) > 0:
            for r in range(2):
                for c in range(2):
                    e = across[r] * down[c] / n
                    score += (box[r][c] - e) ** 2 / e
            left, right = box[0][0] * down[1], box[0][1] * down[0]
            side = (left > right) - (left < right)
        found.append((-round(score, 9), w, side))
    found.sort()
    return found[:k]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        happy = [int(x) for x in data[at:at + n]]
        at += n
        rows = data[at:at + n]
        at += n
        for s, w, side in telling_words(rows, happy, k):
            print("%d %.6f %d" % (w, abs(s), side))


main()
