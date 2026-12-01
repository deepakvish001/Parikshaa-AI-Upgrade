import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    move = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
    x, y = 0, 0
    seen = {(0, 0)}  # the start is a tile the robot has already stood on
    ans = -1
    for i in range(n):
        dx, dy = move[s[i]]
        x += dx
        y += dy
        # Check first, then add: the new tile must not find itself.
        if (x, y) in seen:
            ans = i + 1  # viz: found
            break
        seen.add((x, y))  # viz: new
    sys.stdout.write(f"{ans}\n")


main()
