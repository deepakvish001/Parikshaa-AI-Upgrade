import sys

sys.setrecursionlimit(10000)


def count_leaves(n):
    # Base case: a group of 0 or 1 students cannot split. It is one leaf.
    if n <= 1:
        return 1  # viz: leaf
    # Leap of faith: count_leaves(m) gives the leaves under a group of m.
    # This group's leaves are the leaves of its two parts.
    half = count_leaves(n // 2)
    third = count_leaves(n // 3)
    total = half + third  # viz: join
    return total


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(count_leaves(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
