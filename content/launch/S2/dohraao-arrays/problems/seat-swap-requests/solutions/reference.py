import sys


def swap_seats(a, i, j):
    # Seats are numbered from 1 in the story; boxes are numbered from 0.
    x = i - 1
    y = j - 1
    tmp = a[x]  # viz: hold
    a[x] = a[y]
    a[y] = tmp  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    pos = 2 + n
    for _ in range(q):
        i, j = int(data[pos]), int(data[pos + 1])
        pos += 2
        swap_seats(a, i, j)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
