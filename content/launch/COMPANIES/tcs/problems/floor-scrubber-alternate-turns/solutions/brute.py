import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    floor = data[2:2 + r]
    done = [(0, 0)]
    heading = (0, 1)
    wanted = "R"
    row, col = 0, 0
    while True:
        dr, dc = heading
        sides = {"R": (dc, -dr), "L": (-dc, dr)}
        other = "L" if wanted == "R" else "R"
        chosen = None
        for name, (a, b) in [("S", heading), (wanted, sides[wanted]), (other, sides[other])]:
            y, x = row + a, col + b
            if 0 <= y < r and 0 <= x < c and floor[y][x] == "." and (y, x) not in done:
                chosen = (name, (a, b), y, x)
                break
        if chosen is None:
            break
        name, heading, row, col = chosen
        if name != "S":
            wanted = "L" if name == "R" else "R"
        done.append((row, col))
    print(len(done), row + 1, col + 1)


main()
