import sys

out = []


def calls_and_depth(n):
    bits = 0                          # viz: start
    m = n
    while m > 0:
        m //= 2
        bits += 1                     # viz: halve
    depth = bits + 1
    calls = (1 << (bits + 1)) - 1
    return calls, depth


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])
        calls, depth = calls_and_depth(n)
        out.append(f"{calls} {depth}")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
