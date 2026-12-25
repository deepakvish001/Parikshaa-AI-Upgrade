import sys


SIGNS = ((1, 1), (1, -1), (-1, 1), (-1, -1))


def farthest(note):
    # note is the folded route. Return (largest distance, end x, end y).
    units = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}
    stack = []
    x = y = 0
    peak = [0, 0, 0, 0]
    count = 0
    for ch in note:
        if "0" <= ch <= "9":
            count = count * 10 + int(ch)
            continue
        times = count or 1
        count = 0
        if ch == "(":
            stack.append((x, y, peak, times))
            x = y = 0
            peak = [0, 0, 0, 0]
            continue
        if ch == ")":
            dx, dy, inner = x, y, peak
            x, y, peak, times = stack.pop()
        else:
            dx, dy = units[ch]
            inner = [max(0, a * dx + b * dy) for a, b in SIGNS]
        for i, (a, b) in enumerate(SIGNS):
            last = max(0, (times - 1) * (a * dx + b * dy))
            peak[i] = max(peak[i], a * x + b * y + inner[i] + last)
        x, y = x + times * dx, y + times * dy  # viz: block
    return max(peak), x, y


def main():
    print(*farthest(sys.stdin.read().strip()))


main()
