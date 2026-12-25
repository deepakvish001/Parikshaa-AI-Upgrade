import sys


def one(s, t, c, f, a, b):
    box = s + a
    log = "T"
    pending = None
    if t == 1:
        pending = ("value", box)
    elif t == 2:
        log += "C"
        box *= 2
        if c == 1:
            pending = ("value", box)
        elif c == 2:
            pending = ("error", None)
    log += "F"
    box += b
    if f == 1:
        pending = ("value", box)
    if pending is None:
        log += "A"
        box += 1
        pending = ("value", box)
    shown = "error" if pending[0] == "error" else pending[1]
    return f"{shown} {box} {log}"


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        print(one(*map(int, lines[i].split())))


main()
