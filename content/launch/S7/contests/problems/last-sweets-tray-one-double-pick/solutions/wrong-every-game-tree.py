import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]

    def play(row, mine, his):
        if not row:
            return 0
        options = [row[0] - play(row[1:], his, mine), row[-1] - play(row[:-1], his, mine)]
        if mine and len(row) >= 2:
            options.append(row[0] + row[1] - play(row[2:], his, 0))
            options.append(row[-1] + row[-2] - play(row[:-2], his, 0))
        return max(options)

    print(play(v, 1, 1))


main()
