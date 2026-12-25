import sys


def alnum(c):
    return c.isascii() and c.isalnum()


def codes(text):
    found = []
    for i in range(len(text) - 4):
        head, tail = text[i:i + 2], text[i + 2:i + 5]
        if not all("A" <= c <= "Z" for c in head) or not all("0" <= c <= "9" for c in tail):
            continue
        if i > 0 and alnum(text[i - 1]):
            continue
        if i + 5 < len(text) and alnum(text[i + 5]):
            continue
        found.append((i, text[i:i + 5]))
    return found


def main():
    lines = sys.stdin.read().split("\n")
    table = {"A": codes(lines[0]), "B": codes(lines[1])}
    at = {"A": 0, "B": 0}
    printed = 0
    for row in lines[3:3 + int(lines[2])]:
        parts = row.split()
        name = parts[0]
        if parts[1] == "seek":
            at[name] = int(parts[2])
            continue
        printed += 1
        for start, code in table[name]:
            if start >= at[name]:
                print(code, start)
                at[name] = start + 5
                break
        else:
            print("none")
            at[name] = 0
    if printed == 0:
        print("-")


main()
