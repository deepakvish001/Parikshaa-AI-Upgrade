import sys


def remove_duplicates(a):
    # a is in non-decreasing order. Keep one copy of each value at the front, in order.
    # Return how many values were kept.
    write = 1
    for read in range(1, len(a)):
        if a[read] != a[write - 1]:
            a[write] = a[read]  # viz: keep
            write += 1
    return write  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    m = remove_duplicates(a)
    sys.stdout.write(str(m) + "\n" + " ".join(map(str, a[:m])) + "\n")


main()
