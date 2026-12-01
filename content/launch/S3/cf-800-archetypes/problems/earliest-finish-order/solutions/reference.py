import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        p = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        order = sorted(range(n), key=lambda i: (p[i], i))  # shortest first, ties by index  # viz: sort
        fin = 0  # the minute the current task finishes
        total = 0
        for i in order:
            fin += p[i]
            total += fin                                                       # viz: finish
        out.append(str(total))
        out.append(" ".join(str(i + 1) for i in order))                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
