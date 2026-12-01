import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[i] = the ward of trip i + 1, in 1..n
    # Pass 1: for every trip, add n to the cell of its ward (ward v lives in cell v - 1).
    # a[i] may already have some n added, so its ward is (a[i] - 1) % n + 1.
    for i in range(n):
        j = (a[i] - 1) % n
        a[j] += n   # viz: mark
    # Pass 2: cell v holds its own original value (1..n) plus n per trip to ward v + 1.
    out = []
    for v in range(n):
        cnt = (a[v] - 1) // n
        out.append(cnt)   # viz: count
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
