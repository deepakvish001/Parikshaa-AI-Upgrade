import sys


def is_number(w):
    # A word is a number only if every character is a digit: "a12" and "12b" are not.
    for ch in w:
        if not ("0" <= ch <= "9"):
            return False
    return True


def line_total(line):
    total = 0
    for w in line.split():
        if is_number(w):
            total += int(w)  # viz: add
    return total


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(t):
        line = lines[1 + k]
        answer = line_total(line)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
