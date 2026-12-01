import sys


def with_commas(x):
    # Write x with a comma before every group of 3 digits, counted from the right.
    s = str(x)
    sign = ""
    if s[0] == "-":
        sign = "-"
        s = s[1:]
    size = len(s)
    r = sign
    for i in range(size):
        if i > 0 and (size - i) % 3 == 0:
            r += ","  # viz: comma
        r += s[i]
    return r


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        x = int(data[1 + k])
        answer = with_commas(x)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
