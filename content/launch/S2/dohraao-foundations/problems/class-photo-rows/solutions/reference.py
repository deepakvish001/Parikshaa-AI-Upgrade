import sys


def row_tallest(heights, k):
    # Rows start at 0, k, 2k, ...; the last row may have fewer than k students.
    result = []
    for start in range(0, len(heights), k):
        best = heights[start]  # viz: start
        for j in range(start + 1, min(start + k, len(heights))):
            if heights[j] > best:
                best = heights[j]  # viz: taller
        result.append(best)  # viz: row
    return result


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    heights = [int(x) for x in data[2:2 + n]]
    result = row_tallest(heights, k)
    sys.stdout.write(" ".join(map(str, result)) + "\n")


main()
