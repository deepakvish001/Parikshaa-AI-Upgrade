import sys


def main():
    data = sys.stdin.read().split()
    runs = []
    pos = 1
    for _ in range(int(data[0])):
        if data[pos] == "1":
            p, c, s = int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
            pos += 4
            l, r = p + 1, p
        else:
            l, r = int(data[pos + 1]), int(data[pos + 2])
            c = 0
            pos += 3
        left, right = [], []
        at = 0
        for width, script in runs:
            before = min(width, max(0, l - 1 - at))
            after = min(width, max(0, at + width - r))
            if before:
                left.append((width if before == width else before, script))
            if after:
                right.append((width if after == width else after, script))
            at += width
        new = left + ([(c, s)] if c else []) + right
        runs = []
        for width, script in new:
            if runs and runs[-1][1] == script:
                runs[-1] = (runs[-1][0] + width, script)
            else:
                runs.append((width, script))
        best = 0
        for width, script in runs:
            if width > best:
                best = width
        print(best, len(runs))


main()
