import sys

sys.setrecursionlimit(10000)


def parse_bag(s, pos, depth):
    # s[pos] is the "(" that opens this bag: skip it.
    pos += 1
    # Read the whole weight, digit by digit (it can have up to 4 digits).
    weight = 0
    while s[pos].isdigit():
        weight = weight * 10 + (ord(s[pos]) - 48)
        pos += 1
    pay = weight * depth  # viz: own
    # Leap of faith: parse_bag reads one whole inner bag and tells us its pay and where it ends.
    while s[pos] == "(":
        inner, pos = parse_bag(s, pos, depth + 1)
        pay += inner  # viz: inner
    # s[pos] is the ")" that closes this bag: the next bag starts after it.
    return pay, pos + 1  # viz: close


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        pay, end = parse_bag(data[1 + q], 0, 1)
        out.append(str(pay))
    sys.stdout.write("\n".join(out) + "\n")


main()
