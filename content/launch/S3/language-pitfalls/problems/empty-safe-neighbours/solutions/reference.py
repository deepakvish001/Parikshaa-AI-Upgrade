import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    for j in range(1, q + 1):
        k = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + k]]
        pos += 1 + k
        # range(k - 1) is empty for k = 0 and k = 1: Python has no unsigned sizes.
        best = 0
        for i in range(k - 1):
            d = abs(a[i + 1] - a[i])
            best = max(best, d)                                                # viz: gap
        out.append(str(best))                                                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
