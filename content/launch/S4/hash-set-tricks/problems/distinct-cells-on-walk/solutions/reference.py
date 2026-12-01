import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    move = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
    x, y = 0, 0
    # A Python tuple can be a set element directly: (x, y) is the key of a crossing.
    seen = {(0, 0)}  # the start counts as visited
    repeats = 0
    for i in range(n):
        dx, dy = move[s[i]]
        x += dx
        y += dy
        if (x, y) in seen:
            repeats += 1  # viz: old
        else:
            seen.add((x, y))  # viz: new
    sys.stdout.write(f"{len(seen)}\n")


main()
