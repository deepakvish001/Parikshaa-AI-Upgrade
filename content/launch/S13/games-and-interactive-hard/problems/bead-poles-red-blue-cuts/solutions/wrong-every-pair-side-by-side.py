import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beads = [""]
    for i in range(n):
        beads.append(beads[int(data[1 + i])] + ("2" if data[1 + n][i] == "R" else "0"))
    mine = [b + "1" for b in beads]
    turned = [b.translate({48: 50, 50: 48}) + "1" for b in beads]
    count = [0, 0, 0]
    for j in range(1, n + 1):
        for i in range(1, j):
            count[0 if mine[i] > turned[j] else 1 if mine[i] == turned[j] else 2] += 1
    print(*count)


main()
