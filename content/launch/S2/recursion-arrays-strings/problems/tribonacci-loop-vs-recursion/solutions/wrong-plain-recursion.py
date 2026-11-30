import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


# Wrong: the plain recursion straight from the definition. Every call makes three
# more calls, and the same small values are computed again and again: about 1.84^n
# calls. Already n = 35 takes far too long; for very large n the recursion is
# also far too deep. Either way it fails.
def trib(n):
    if n == 0:
        return 0
    if n <= 2:
        return 1
    return (trib(n - 1) + trib(n - 2) + trib(n - 3)) % MOD


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        out.append(str(trib(int(data[1 + k]))))
    print("\n".join(out))


main()
