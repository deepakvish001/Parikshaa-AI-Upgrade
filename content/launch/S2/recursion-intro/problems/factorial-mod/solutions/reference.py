import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


def fact_mod(n):
    # Base case: 0! = 1! = 1.
    if n <= 1:
        return 1  # viz: base
    # Leap of faith: fact_mod(n - 1) is (n - 1)! mod MOD. Multiply by n, then take % again.
    rest = fact_mod(n - 1)  # viz: back
    return n * rest % MOD


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = fact_mod(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
