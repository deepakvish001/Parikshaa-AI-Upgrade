import sys


def fewest_steps(grid):
    # grid is a list of r strings of length c. Return the fewest steps, or -1.
    width = len(grid[0]) + 2
    cells = "#" * width + "".join("#" + row + "#" for row in grid) + "#" * width
    total = sum(1 for ch in cells if "a" <= ch <= "f")
    full = (1 << total) - 1
    if full == 0:
        return 0
    start = cells.index("@")
    seen = bytearray(len(cells) * 64)
    seen[start * 64] = 1
    frontier = [(start, 0)]
    steps = 0
    while frontier:
        steps += 1
        following = []
        for pos, keys in frontier:
            for p in (pos - 1, pos + 1, pos - width, pos + width):
                ch = cells[p]
                if ch == "#":
                    continue
                have = keys
                if "a" <= ch <= "f":
                    have |= 1 << (ord(ch) - 97)
                elif "A" <= ch <= "F" and not keys >> (ord(ch) - 65) & 1:
                    continue
                if seen[p * 64 + have]:
                    continue
                if have == full:
                    return steps
                seen[p * 64 + have] = 1
                following.append((p, have))
        frontier = following  # viz: level
    return -1


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(fewest_steps(data[2:2 + r]))


main()
