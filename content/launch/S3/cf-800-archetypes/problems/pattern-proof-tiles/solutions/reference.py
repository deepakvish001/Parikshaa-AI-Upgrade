import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(1, t + 1):
        n = int(data[i])
        # ways(k) = ways(k - 1) + 2 * ways(k - 2): the left end is 1 vertical domino, or
        # 2 stacked horizontal dominoes, or 1 square. ways(0) = ways(1) = 1.
        prev2, prev1 = 1, 1
        for k in range(2, n + 1):
            cur = prev1 + 2 * prev2                                            # viz: step
            prev2, prev1 = prev1, cur
        out.append(str(prev1))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
