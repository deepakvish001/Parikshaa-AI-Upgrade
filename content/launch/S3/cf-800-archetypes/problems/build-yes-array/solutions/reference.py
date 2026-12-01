import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(t):
        n = int(data[1 + 2 * k])
        s = int(data[2 + 2 * k])
        need = n * (n + 1) // 2  # 1 + 2 + ... + n: the smallest possible total     # viz: need
        if s < need:
            line = "-1"
        else:
            vals = list(range(1, n)) + [s - (need - n)]  # 1 .. n-1, and the rest
            line = " ".join(map(str, vals))
        out.append(line)                                                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
