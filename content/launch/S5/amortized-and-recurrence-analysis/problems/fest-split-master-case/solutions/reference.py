import sys


def compare_with_power(a, b, d):
    # Return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d, without ever building a number above a * b.
    p = 1
    for _ in range(d):
        if p > a // b:
            # p * b would already be bigger than a, and b^d is at least p * b.
            return -1  # viz: over
        p *= b  # viz: grow
    res = 0 if p == a else (1 if a > p else -1)  # viz: decide
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    words = {-1: "ROOT", 0: "EVEN", 1: "LEAVES"}
    out = []
    for q in range(t):
        a, b, d = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
        out.append(words[compare_with_power(a, b, d)])
    sys.stdout.write("\n".join(out) + "\n")


main()
