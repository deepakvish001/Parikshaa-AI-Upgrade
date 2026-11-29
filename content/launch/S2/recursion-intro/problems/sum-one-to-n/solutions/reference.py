import sys

sys.setrecursionlimit(20000)


def sum_to(n):
    # Base case: the sum of no numbers is 0.
    if n == 0:
        return 0  # viz: base
    # Leap of faith: sum_to(n - 1) is 1 + 2 + ... + (n - 1). Add n to it.
    rest = sum_to(n - 1)  # viz: back
    return rest + n


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = sum_to(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
