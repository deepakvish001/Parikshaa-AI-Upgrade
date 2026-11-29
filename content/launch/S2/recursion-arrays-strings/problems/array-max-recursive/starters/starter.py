import sys

sys.setrecursionlimit(20000)


def best_index_from(a, i):
    # Return the index of the largest value in a[i ..], the first one on a tie. Use recursion (no loop).
    # Base case: i == len(a) - 1, only a[i] is left. Recursive case: compare a[i] with the best of a[i + 1 ..].
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    idx = best_index_from(a, 0)
    sys.stdout.write(f"{a[idx]} {idx}\n")


main()
