import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # jar types, each 1, 2 or 3
    end1 = a.count(1)              # the zone of type 1 is positions 0 .. end1 - 1
    end2 = end1 + a.count(2)       # the zone of type 2 is end1 .. end2 - 1, the zone of type 3 the rest
    # c[x][y]: how many jars of type x + 1 stand in the zone of type y + 1 (0-based table)
    c = [[0] * 3 for _ in range(3)]
    for i in range(n):
        zone = 0 if i < end1 else (1 if i < end2 else 2)
        c[a[i] - 1][zone] += 1   # viz: count
    swaps = 0
    left = 0   # misplaced jars that are still left after all the 2-cycles
    for x in range(3):
        for y in range(x + 1, 3):
            two = min(c[x][y], c[y][x])   # jar pairs that 1 swap sends home together
            swaps += two
            left += c[x][y] + c[y][x] - 2 * two   # viz: pair
    # The jars left over form 3-cycles: 3 jars, 2 swaps each.
    swaps += 2 * (left // 3)   # viz: rest
    sys.stdout.write(str(swaps) + "\n")


main()
