import sys


def count_shapes(n):
    # Return the number of search trees on n books, modulo 1000000007.
    def trees(size):
        if size <= 1:
            return 1
        return sum(trees(l) * trees(size - 1 - l) for l in range(size)) % 1000000007

    return trees(n)


def main():
    print(count_shapes(int(sys.stdin.read())))


from operator import mul

main()
