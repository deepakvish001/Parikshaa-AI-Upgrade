import sys


def insert_at(a, size, p, x):
    # Put x so that it becomes value number p (1-based). Shift from the end to make a hole.
    for i in range(size, p - 1, -1):
        a[i] = a[i - 1]
    a[p - 1] = x
    return size + 1


def delete_at(a, size, p):
    # Remove value number p (1-based). Shift the values after it one box to the left.
    for i in range(p - 1, size - 1):
        a[i] = a[i + 1]
    return size - 1


def reverse_shelf(a, size):
    # Reverse only the boxes in use: a[0..size - 1].
    left, right = 0, size - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] * (n + q)
    for i in range(n):
        a[i] = int(data[2 + i])
    size = n  # viz: start
    pos = 2 + n
    p = x = 0
    for _ in range(q):
        op = data[pos]
        if op == b"I":
            p, x = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            size = insert_at(a, size, p, x)  # viz: insert
        elif op == b"D":
            p = int(data[pos + 1])
            pos += 2
            size = delete_at(a, size, p)  # viz: delete
        else:
            pos += 1
            reverse_shelf(a, size)  # viz: reverse
    sys.stdout.write(" ".join(map(str, a[:size])) + "\n")


main()
