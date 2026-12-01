import sys

sys.setrecursionlimit(10000)


def paint_from(pos, colours, pattern, cur, lines):
    n = len(pattern)
    if pos == n:
        lines.append("".join(cur))
        return 1
    ways = 0
    choices = colours if pattern[pos] == "?" else pattern[pos]
    for x in choices:
        # Wrong: the left neighbour is checked only for free stalls. A pre-coloured stall is "fixed",
        # so it is trusted, and a free stall just before it may get the same colour.
        if pattern[pos] == "?" and pos > 0 and cur[pos - 1] == x:
            continue
        cur.append(x)
        ways += paint_from(pos + 1, colours, pattern, cur, lines)
        cur.pop()
    return ways


def main():
    data = sys.stdin.read().split()
    colours, pattern = data[2], data[3]
    lines = []
    count = paint_from(0, colours, pattern, [], lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
