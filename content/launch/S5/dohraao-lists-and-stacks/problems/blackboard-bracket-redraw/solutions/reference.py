import sys


def min_redraw_time(s, a, b):
    # An odd number of brackets can never be balanced.
    if len(s) % 2 == 1:
        return -1
    # All brackets look alike, so the stack of open brackets only needs its size.
    waiting = 0  # '(' on the stack, still waiting for a partner
    lonely = 0   # ')' that came when the stack was empty
    for ch in s:
        if ch == "(":
            waiting += 1  # viz: open
        elif waiting > 0:
            waiting -= 1  # viz: match
        else:
            lonely += 1  # viz: lonely
    # What is left is ")))...(((" : pair the lonely ')' among themselves and the waiting '('
    # among themselves. Half of each group is redrawn, rounded up.
    return b * ((lonely + 1) // 2) + a * ((waiting + 1) // 2)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        s = data[pos + 2].decode()
        pos += 3
        out.append(str(min_redraw_time(s, a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
