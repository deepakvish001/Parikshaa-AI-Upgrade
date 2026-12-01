import sys

sys.setrecursionlimit(10000)


def paint_from(pos, colours, pattern, cur, lines):
    n = len(pattern)
    # Base case: every stall has a colour, and every pair of neighbours was checked on the way.
    if pos == n:
        lines.append("".join(cur))  # viz: leaf
        return 1
    ways = 0
    # A pre-coloured stall has one choice; a free stall '?' tries every colour in the given order.
    choices = colours if pattern[pos] == "?" else pattern[pos]
    for x in choices:
        # Check at once: the left neighbour is already painted, so a clash cuts this whole branch.
        if pos > 0 and cur[pos - 1] == x:
            continue
        cur.append(x)  # viz: place
        ways += paint_from(pos + 1, colours, pattern, cur, lines)
        # Backtrack: take the colour off the stall again.
        cur.pop()  # viz: back
    return ways


def main():
    data = sys.stdin.read().split()
    colours, pattern = data[2], data[3]
    lines = []
    count = paint_from(0, colours, pattern, [], lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
