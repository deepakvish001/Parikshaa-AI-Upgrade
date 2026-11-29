import sys


def first_in_order(a, b):
    # Python compares strings in dictionary order by character codes, so 'Z' (90) < 'a' (97).
    if a < b:
        return a
    if b < a:
        return b
    return "EQUAL"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        answer = first_in_order(a, b)  # viz: pick
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
