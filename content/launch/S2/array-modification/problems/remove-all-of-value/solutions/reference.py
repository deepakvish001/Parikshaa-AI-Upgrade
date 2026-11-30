import sys


def remove_all(a, x):
    # Copy every value that is not x to the front of a, in order. Return how many were kept.
    write = 0
    for read in range(len(a)):
        if a[read] != x:
            a[write] = a[read]  # viz: keep
            write += 1
    return write  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    m = remove_all(a, x)
    sys.stdout.write(str(m) + "\n" + " ".join(map(str, a[:m])) + "\n")


main()
