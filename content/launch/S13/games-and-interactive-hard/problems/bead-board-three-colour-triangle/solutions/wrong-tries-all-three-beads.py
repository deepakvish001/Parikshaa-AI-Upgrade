import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beads = {"R": [], "G": [], "B": []}
    for r in range(n):
        for c in range(n):
            beads[data[1 + r][c]].append((r + 1, c + 1))
    for red in beads["R"]:
        for green in beads["G"]:
            for blue in beads["B"]:
                one, two, three = sorted([red, green, blue])
                r, c = one
                if three != (r + 1, c + 1):
                    continue
                if two == (r, c + 1):
                    print(r, c, 1)
                    return
                if two == (r + 1, c):
                    print(r, c, 2)
                    return


main()
