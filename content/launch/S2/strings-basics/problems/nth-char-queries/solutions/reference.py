import sys


def nth_char(s, i):
    # Position i counts from 1, so it lives in box i - 1. It exists only when 1 <= i <= n.
    n = len(s)
    if i < 1 or i > n:
        return "OUT"
    return s[i - 1]


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    q = int(data[1])
    out = []
    for k in range(q):
        i = int(data[2 + k])
        answer = nth_char(s, i)
        out.append(answer)  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
