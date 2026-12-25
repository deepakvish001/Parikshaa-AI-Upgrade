import sys


def main():
    data = sys.stdin.read().split()
    r, c, s, h = map(int, data[:4])
    d = [int(x) for x in data[4:]]

    def go(i, j, heat, lid):
        options = []
        choices = [(min(h, heat + d[i * c + j]), lid)]
        if lid:
            choices.append((heat, False))
        for now, left in choices:
            if now <= 0:
                continue
            if i == r - 1 and j == c - 1:
                options.append(now)
            if i + 1 < r:
                options.append(go(i + 1, j, now, left))
            if j + 1 < c:
                options.append(go(i, j + 1, now, left))
        return max(options, default=-1)

    print(go(0, 0, s, True))


main()
