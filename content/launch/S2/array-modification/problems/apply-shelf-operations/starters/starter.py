import sys


def insert_at(a, size, p, x):
    # Put x so that it becomes value number p (p counts from 1). Shift the values from
    # the end to make a hole, then return the new size.
    # TODO: your code here
    return size


def delete_at(a, size, p):
    # Remove value number p (p counts from 1). Shift the values after it one box left,
    # then return the new size.
    # TODO: your code here
    return size


def reverse_shelf(a, size):
    # Reverse only the boxes in use: a[0] to a[size - 1].
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] * (n + q)
    for i in range(n):
        a[i] = int(data[2 + i])
    size = n
    pos = 2 + n
    for _ in range(q):
        op = data[pos]
        if op == b"I":
            p, x = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            size = insert_at(a, size, p, x)
        elif op == b"D":
            p = int(data[pos + 1])
            pos += 2
            size = delete_at(a, size, p)
        else:
            pos += 1
            reverse_shelf(a, size)
    sys.stdout.write(" ".join(map(str, a[:size])) + "\n")


main()
