import sys


def main():
    # Plays the night hour by hour, with swaps only at whole hours: in every hour the g torches take the g batteries
    # that have the most charge left. It stops at the first hour that cannot be lit. No formula, no binary search.
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + m]]
    out = []
    for j in range(q):
        g = int(data[2 + m + j])
        left = c[:]
        hours = 0
        while True:
            left.sort(reverse=True)
            if g > m or left[g - 1] == 0:
                break
            for i in range(g):
                left[i] -= 1
            hours += 1
        out.append(hours)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
