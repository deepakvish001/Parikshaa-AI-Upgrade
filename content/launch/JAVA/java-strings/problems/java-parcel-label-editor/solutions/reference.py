import sys


def main():
    words = sys.stdin.read().split("\n")
    text = {"A": words[0], "B": words[1]}
    for i in range(int(words[2])):
        p = words[3 + i].split()
        op, name = p[0], p[1]
        s = text[name]
        if op == "flip":
            s = s[::-1]
        else:
            k = int(p[2])
            limit = len(s) if op == "add" else len(s) - 1
            if not 0 <= k <= limit:
                print("no")
                continue
            s = s[:k] + p[3] + s[k:] if op == "add" else s[:k] + s[k + 1:]
        text[name] = s
        print(s or "-")


main()
