import sys


def find_missing(n, tickets):
    # 1 + 2 + ... + n = n(n + 1) / 2. Take away the tickets we have: what is left is the
    # lost one. Python ints never overflow; C++ and Java use 64-bit for these sums.
    expected = n * (n + 1) // 2
    total = 0
    for i in range(len(tickets)):
        total += tickets[i]  # viz: add
    missing = expected - total  # viz: result
    return missing


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    tickets = [int(x) for x in data[1:n]]
    sys.stdout.write(str(find_missing(n, tickets)) + "\n")


main()
