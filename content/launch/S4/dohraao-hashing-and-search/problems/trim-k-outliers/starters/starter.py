import sys


def main():
    data = sys.stdin.buffer.read().split()
    g, k = int(data[0]), int(data[1])
    groups = [(int(data[2 + 2 * t]), int(data[3 + 2 * t])) for t in range(g)]   # (reading, count)
    best = 0
    # TODO: remove exactly k readings so that the largest minus the smallest kept reading is as small as possible
    print(best)


main()
