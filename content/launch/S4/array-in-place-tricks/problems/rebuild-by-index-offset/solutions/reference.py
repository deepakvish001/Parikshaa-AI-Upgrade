import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[i] = the seat the student in seat i moves to
    # Pass 1: a[i] keeps its old value in a[i] % n and gets the new value b[i] in a[i] // n.
    # When we reach i, a[i] is still old, so a[i] is a valid index. a[a[i]] may already be
    # changed, so its old value is a[a[i]] % n.
    for i in range(n):
        a[i] += (a[a[i]] % n) * n   # viz: add
    # Pass 2: keep only the new value.
    for i in range(n):
        a[i] //= n   # viz: split
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
