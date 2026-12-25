import sys


def count_triangles(lengths):
    a = sorted(lengths)
    total = 0
    for k in range(len(a) - 1, 1, -1):
        i, j = 0, k - 1
        longest = a[k]
        while i < j:
            if a[i] + a[j] > longest:
                total += j - i  # viz: add
                j -= 1
            else:
                i += 1  # viz: up
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_triangles([int(x) for x in data[1:n + 1]]))


main()
