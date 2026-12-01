import sys

MOD = 1000000007


def trib_mod(n):
    # Return T(n) % MOD, where T(0) = 0, T(1) = 1, T(2) = 1, T(n) = T(n - 1) + T(n - 2) + T(n - 3).
    # n can be 10^5: plain recursion is far too slow. Use a loop that keeps only the last three values,
    # and take % MOD after every addition.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(trib_mod(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
