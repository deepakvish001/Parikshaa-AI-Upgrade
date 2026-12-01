import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for tc in range(t):
        n = int(data[1 + 2 * tc])
        m = int(data[2 + 2 * tc])
        all_pairs = n * (n - 1) // 2                                           # viz: all
        block_pairs = m * (m - 1) // 2                                         # viz: block
        out.append(str(all_pairs - block_pairs))                               # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
