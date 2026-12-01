import sys

out = []


def main():
    # Read the whole input at once: up to 2 * 10^5 weights plus the counts.
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        total = 0
        for k in range(pos, pos + n):
            w = int(data[k])
            total += w                                                         # viz: add
        pos += n
        out.append(str(total))                                                 # viz: answer
    # ALL totals on 1 line, separated by single spaces, as the ticker needs.
    sys.stdout.write(" ".join(out) + "\n")


main()
