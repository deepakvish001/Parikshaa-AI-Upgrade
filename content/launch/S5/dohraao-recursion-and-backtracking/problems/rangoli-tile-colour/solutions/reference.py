import sys


def tile_colour(k, r, c):
    # Base case: the level-0 pattern is one dark tile.
    if k == 0:
        res = "D"  # viz: base
        return res
    # The pattern of level k is four copies of level k - 1, each half wide.
    half = 1 << (k - 1)
    flip = r > half and c > half
    # Move (r, c) into its copy: subtract half from a row or column in the second half.
    nr = r - half if r > half else r
    nc = c - half if c > half else c
    # Leap of faith: tile_colour(k - 1, ...) is right for the smaller pattern.
    inner = tile_colour(k - 1, nr, nc)
    if flip:
        # Bottom-right copy: every colour is swapped.
        res = "L" if inner == "D" else "D"  # viz: flipped
    else:
        res = inner  # viz: same
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        k = int(data[1 + 3 * q])
        r = int(data[2 + 3 * q])
        c = int(data[3 + 3 * q])
        out.append(tile_colour(k, r, c))
    sys.stdout.write("\n".join(out) + "\n")


main()
