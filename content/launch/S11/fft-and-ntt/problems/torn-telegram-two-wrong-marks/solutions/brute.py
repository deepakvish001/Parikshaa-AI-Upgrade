import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    tape, word = data[2], data[3]
    lines = []
    for s in range(n - m + 1):
        slips = []
        for j in range(m):
            a, b = tape[s + j], word[j]
            if a != "?" and b != "?" and a != b:
                slips.append(j + 1)
                if len(slips) > 2:
                    break
        if len(slips) <= 2:
            lines.append([s + 1, len(slips)] + slips)
    print(len(lines))
    for row in lines:
        print(*row)


main()
