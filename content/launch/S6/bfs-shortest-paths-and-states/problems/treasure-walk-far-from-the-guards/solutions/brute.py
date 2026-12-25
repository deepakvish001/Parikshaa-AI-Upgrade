import sys


def main():
    data = sys.stdin.read().split()
    r, c, s = int(data[0]), int(data[1]), int(data[2])
    rows = data[3:3 + r]
    posts = [(i, j) for i in range(r) for j in range(c) if rows[i][j] == "G"]
    gap = [[min(abs(i - a) + abs(j - b) for a, b in posts) for j in range(c)] for i in range(r)]
    answer = -1
    for g in range(r + c):
        steps = {}
        if gap[0][0] >= g:
            steps[(0, 0)] = 0
        changed = True
        while changed:
            changed = False
            for i in range(r):
                for j in range(c):
                    if rows[i][j] == "#" or gap[i][j] < g:
                        continue
                    for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                        if (a, b) in steps and steps[(a, b)] + 1 < steps.get((i, j), 10**9):
                            steps[(i, j)] = steps[(a, b)] + 1
                            changed = True
        if steps.get((r - 1, c - 1), 10**9) > s:
            break
        answer = g
    print(answer)


main()
