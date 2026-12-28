import sys


def tidy_line(text, marks):
    out = ""
    gap = False
    for ch in text:
        if ch == " " or ch in marks:
            gap = True
            continue
        if gap and out != "":
            out += " "
        gap = False
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        out += ch
    return out


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        marks = rows[1 + 2 * i].rstrip("\r")[1:-1]
        text = rows[2 + 2 * i].rstrip("\r")[1:-1]
        print('"' + tidy_line(text, marks) + '"')


main()
