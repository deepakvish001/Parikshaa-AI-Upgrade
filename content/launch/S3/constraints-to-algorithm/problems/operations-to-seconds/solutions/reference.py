import sys

out = []


def seconds_needed(c, s):
    full = c // s                  # viz: full
    left = c % s                   # viz: left
    if left > 0:
        full = full + 1            # viz: extra
    return full


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        c = int(data[1 + 2 * i])
        s = int(data[2 + 2 * i])
        out.append(seconds_needed(c, s))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
