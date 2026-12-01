import sys


def code_of(c):
    # Every character is stored as a number: its ASCII code.
    return ord(c)


def alphabet_position(c):
    # 1 for 'a' or 'A', up to 26 for 'z' or 'Z'. 0 means c is not a letter.
    if "a" <= c <= "z":
        return ord(c) - ord("a") + 1
    if "A" <= c <= "Z":
        return ord(c) - ord("A") + 1
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        c = data[1 + k].decode()
        code = code_of(c)
        pos = alphabet_position(c)
        shown = str(pos) if pos > 0 else "-"
        out.append(str(code) + " " + shown)  # viz: show
    sys.stdout.write("\n".join(out) + "\n")


main()
