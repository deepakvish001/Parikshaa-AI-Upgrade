import sys

sys.setrecursionlimit(10000)


def merge_work(n):
    # work(n) = n * L - 2^L + n with L = ceil(log2 n), L taken from floating point
    import math
    L = math.ceil(math.log2(n))
    return n * L - (1 << L) + n

def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(merge_work(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
