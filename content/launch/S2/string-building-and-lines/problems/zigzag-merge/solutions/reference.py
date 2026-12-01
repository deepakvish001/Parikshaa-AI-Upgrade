import sys


def zigzag_merge(a, b):
    # a[0] b[0] a[1] b[1] ... while both words have letters, then the rest of the longer word.
    m = min(len(a), len(b))
    r = ""
    for i in range(m):
        r += a[i]
        r += b[i]  # viz: pair
    r += a[m:]
    r += b[m:]  # viz: tail
    return r


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k]
        b = data[2 + 2 * k]
        answer = zigzag_merge(a, b)
        out.append(answer)
    sys.stdout.write("\n".join(out) + "\n")


main()
