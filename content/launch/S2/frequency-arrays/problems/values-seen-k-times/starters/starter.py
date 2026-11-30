import sys


def values_seen_k(a, k):
    # Return a list of every value that appears exactly k times in a,
    # from smallest to largest. Return an empty list if there is none.
    # TODO: your code here
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    found = values_seen_k(a, k)
    if not found:
        sys.stdout.write("NONE\n")
    else:
        sys.stdout.write(" ".join(map(str, found)) + "\n")


main()
