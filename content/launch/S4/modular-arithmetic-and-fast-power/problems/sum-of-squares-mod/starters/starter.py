import sys


def solve(n):
    # TODO: return (1*1 + 2*2 + ... + n*n) mod 1000000007. n can be 10^18.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        out.append(str(solve(int(data[1 + i]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
