def judge(chars, count):
    size = len(chars)
    digits = sum(1 for c in chars if "0" <= c <= "9")
    small = sum(1 for c in chars if "a" <= c <= "z")
    big = sum(1 for c in chars if "A" <= c <= "Z")
    minus = size > 1 and chars[0] == "-" and digits == size - 1
    if size == 0:
        count[0] += 1
    elif size == 6 and digits == 6 and chars[0] != "0":
        count[1] += 1
    elif digits == size or minus:
        count[2] += 1
        value = 0
        for c in chars:
            if c != "-":
                value = value * 10 + ord(c) - ord("0")
        count[7] += -value if minus else value
    elif big == size and 2 <= size <= 4:
        count[3] += 1
    elif big + small == size:
        count[4] += 1
    elif big + small + digits == size:
        count[5] += 1
    else:
        count[6] += 1


def main():
    tape = input()
    count = [0] * 8
    chars = []
    for c in tape:
        if c == ";":
            judge(chars, count)
            chars = []
        else:
            chars.append(c)
    judge(chars, count)
    names = ["EMPTY", "PIN", "NUMBER", "STATION", "WORD", "CODE", "JUNK", "SUM"]
    for name, value in zip(names, count):
        print(name, value)


main()
