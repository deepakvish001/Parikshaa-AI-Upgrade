import sys


def delete_at(a, size, p):
    # Close the hole at box p - 1: every value after it moves one box to the LEFT,
    # starting next to the hole. Then one box fewer is in use.
    pos = p - 1
    for i in range(pos, size - 1):
        a[i] = a[i + 1]  # viz: shift
    size -= 1  # viz: shrink
    return size


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    p = int(data[1 + n])
    new_size = delete_at(a, n, p)
    sys.stdout.write(" ".join(map(str, a[:new_size])) + "\n")


main()
