import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    p = 1
    for j in range(q):
        k = int(data[p])
        a = [int(t) for t in data[p + 1:p + 1 + k]]
        p += 1 + k
        rises = 0
        # range(k - 1) is empty when k is 0 or 1: Python ints have no unsigned wrap-around.
        for i in range(k - 1):
            if a[i] < a[i + 1]:
                rises += 1                                         # viz: rise
        out.append(str(rises))                                     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
