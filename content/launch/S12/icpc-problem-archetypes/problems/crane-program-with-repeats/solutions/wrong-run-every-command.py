import sys


def main():
    data = sys.stdin.read().split()
    text = data[0]
    times = [int(v) for v in data[2:]]
    close, opened = {}, []
    for i, ch in enumerate(text):
        if ch == "(":
            opened.append(i)
        elif ch == ")":
            close[opened.pop()] = i
    x = y = 0
    dx, dy = 0, 1
    cells = [(0, 0)]
    loops = []
    i, number = 0, 0
    while i < len(text):
        ch = text[i]
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            loops.append([i + 1, number])
            number = 0
        elif ch == ")":
            loops[-1][1] -= 1
            if loops[-1][1]:
                i = loops[-1][0]
                continue
            loops.pop()
        elif ch == "R":
            dx, dy = dy, -dx
        elif ch == "L":
            dx, dy = -dy, dx
        else:
            x, y = x + dx, y + dy
            cells.append((x, y))
        i += 1
    xs = [c[0] for c in cells]
    ys = [c[1] for c in cells]
    print(min(xs), max(xs), min(ys), max(ys))
    for t in times:
        print(*cells[t])


main()
