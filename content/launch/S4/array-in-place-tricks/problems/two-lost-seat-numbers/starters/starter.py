import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    b = [int(x) for x in data[1:n - 1]]   # the n - 2 seats on the chart
    # TODO: find the 2 lost seats p < q
    p, q = 0, 0
    sys.stdout.write(f"{p} {q}\n")


main()
