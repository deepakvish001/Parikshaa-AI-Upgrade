import sys


def to_capital(c):
    if "a" <= c <= "z":
        return chr(ord(c) - ord("a") + ord("A"))
    return c


def roll_call_name(line):
    # The last word is the surname; every word before it gives one initial.
    words = line.split()
    surname = "".join(to_capital(c) for c in words[-1])
    initials = []
    for i in range(len(words) - 1):
        initials.append(to_capital(words[i][0]) + ".")  # viz: initial
    return surname + " " + "".join(initials)


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    out = []
    for i in range(1, n + 1):
        name = roll_call_name(lines[i])
        out.append(name)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
