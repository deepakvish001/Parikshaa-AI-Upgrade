import sys


def count_doses(queries):
    # Each query is (L, R, k). Return the list of counts.
    sizes = [1, 2]
    while sizes[-1] <= 10**15:
        sizes.append(sizes[-1] + sizes[-2])
    n = len(sizes)
    ways = [[0] * 41 for _ in range(n + 1)]
    for i in range(n + 1):
        ways[i][0] = 1
    ways[1][1] = 1
    for i in range(2, n + 1):
        for j in range(1, 41):
            ways[i][j] = ways[i - 1][j] + ways[i - 2][j - 1]

    def upto(x, need):
        if x <= 0:
            return 0
        i = n - 1
        while sizes[i] > x:
            i -= 1
        count = 0
        while i >= 0 and need > 0:
            if sizes[i] <= x:  # viz: size
                count += ways[i][need]
                x -= sizes[i]
                need -= 1
                i -= 2
            else:
                i -= 1
        return count + (need == 0 and x == 0)

    return [upto(r, k) - upto(low - 1, k) for low, r, k in queries]


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]
    print("\n".join(map(str, count_doses(queries))))


main()
