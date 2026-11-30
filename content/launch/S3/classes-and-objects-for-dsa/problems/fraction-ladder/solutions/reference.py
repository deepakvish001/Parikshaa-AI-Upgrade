import sys
from functools import cmp_to_key

A = []
B = []
out = []


def before(i, j):
    # a_i / b_i < a_j / b_j exactly when a_i * b_j < a_j * b_i (both b are positive).
    left, right = A[i] * B[j], A[j] * B[i]   # viz: cross
    if left != right:
        return -1 if left < right else 1
    tie = -1 if i < j else (1 if i > j else 0)   # viz: tie
    return tie


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    for k in range(n):
        A.append(int(data[1 + 2 * k]))
        B.append(int(data[2 + 2 * k]))
    order = sorted(range(n), key=cmp_to_key(before))
    for i in order:
        out.append(i + 1)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
