import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    cut = 2 + 2 * m
    line = [[int(x), int(y)] for x, y in zip(data[2:cut:2], data[3:cut:2])]
    i, j = 0, m - 1
    for letter, turns in zip(data[cut::2], map(int, data[cut + 1::2])):
        while turns:
            a, b = line[i][0], line[j][0]
            left = a < b if letter == "A" else a > b
            x = i if left else j
            use = min(turns, line[x][1])
            line[x][1] -= use
            turns -= use
            if line[x][1] == 0:
                if left:
                    i += 1
                else:
                    j -= 1
    print(line[i][0])


main()
