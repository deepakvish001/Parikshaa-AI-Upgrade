import sys


def most_bricks(yard, k):
    none = -10**9
    rows, cols = len(yard), len(yard[0])
    right = [None] * cols
    down = [None] * cols
    for i in range(rows):
        for j in range(cols):
            here = yard[i][j]
            if i == 0 and j == 0:
                right[j] = [here] + [none] * k
                down[j] = right[j][:]
                continue
            new_right = [none] * (k + 1)
            new_down = [none] * (k + 1)
            for t in range(k + 1):
                if j:
                    turned = down[j - 1][t - 1] if t else none
                    new_right[t] = max(right[j - 1][t], turned) + here
                if i:
                    turned = right[j][t - 1] if t else none
                    new_down[t] = max(down[j][t], turned) + here
            right[j], down[j] = new_right, new_down  # viz: cell
    return max(-1, max(right[-1]), max(down[-1]))


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[0], data[1], data[2]
    print(most_bricks([data[3 + i * c:3 + (i + 1) * c] for i in range(r)], k))


main()
