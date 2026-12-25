import sys


def total_clinks(h, b):
    # Return the smallest total number of clinks.
    line = list(zip(h, b))
    total = 0
    width = 1
    while width < len(line):
        merged = []
        for low in range(0, len(line), 2 * width):
            left = line[low:low + width]
            right = line[low + width:low + 2 * width]
            waiting = sum(x[1] for x in left)
            i = 0
            count = len(left)
            for dancer in right:
                while i < len(left) and left[i][0] <= dancer[0]:
                    waiting -= left[i][1]
                    count -= 1
                    merged.append(left[i])  # viz: stay
                    i += 1
                total += dancer[1] * count + waiting
                merged.append(dancer)  # viz: pass
            merged.extend(left[i:])
        line = merged
        width *= 2
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(total_clinks(data[1:1 + n], data[1 + n:]))


main()
