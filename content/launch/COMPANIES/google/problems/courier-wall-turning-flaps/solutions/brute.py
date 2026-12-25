import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    top = [int(x) for x in data[2:2 + c]]
    flap = data[2 + c:]
    used = [0] * (r * c)
    bins = [0] * c
    for start in range(c):
        for _ in range(top[start]):
            j = start
            for i in range(r):
                cell = i * c + j
                way = flap[cell][used[cell] % len(flap[cell])]
                used[cell] += 1
                if way == "L" and j > 0:
                    j -= 1
                elif way == "R" and j < c - 1:
                    j += 1
            bins[j] += 1
    print(*bins)


main()
