import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


def fact_mod(n):
    # Return n! % MOD, using recursion (no loop). Take % after every multiply.
    # Base case: 0! = 1! = 1. Recursive case: use fact_mod(n - 1).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(fact_mod(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
