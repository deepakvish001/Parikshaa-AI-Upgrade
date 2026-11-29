import sys


def repeat_pattern(w, k):
    # k copies of w, with "-" before every copy except the first.
    r = ""
    for j in range(k):
        if j > 0:
            r += "-"
        r += w  # viz: copy
    return r


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        w = data[pos].decode()
        k = int(data[pos + 1])
        pos += 2
        answer = repeat_pattern(w, k)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
