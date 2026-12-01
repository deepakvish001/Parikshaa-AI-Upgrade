import sys


def to_upper(ch):
    # A small letter moves up by the same gap as 'a' to 'A'; anything else stays.
    if "a" <= ch <= "z":
        return chr(ord(ch) - ord("a") + ord("A"))
    return ch


def initials_of(name):
    # A word starts at a letter that is at index 0 or has a space just before it.
    r = ""
    for i in range(len(name)):
        if name[i] != " " and (i == 0 or name[i - 1] == " "):
            ch = to_upper(name[i])
            if r != "":
                r += "."
            r += ch  # viz: initial
    return r


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(t):
        name = lines[1 + k]
        answer = initials_of(name)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
