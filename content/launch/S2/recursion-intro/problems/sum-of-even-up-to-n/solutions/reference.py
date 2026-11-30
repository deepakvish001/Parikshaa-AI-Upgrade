import sys

sys.setrecursionlimit(20000)


def even_sum(n):
    # Base case: below 2 there is no even number to add.
    if n < 2:
        return 0  # viz: base
    # An odd n is not added: the answer is the same as for n - 1, which is even.
    if n % 2 == 1:
        total = even_sum(n - 1)  # viz: odd
        return total
    # Leap of faith: even_sum(n - 2) is 2 + 4 + ... + (n - 2). We add n to it.
    rest = even_sum(n - 2)
    total = n + rest  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(even_sum(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
