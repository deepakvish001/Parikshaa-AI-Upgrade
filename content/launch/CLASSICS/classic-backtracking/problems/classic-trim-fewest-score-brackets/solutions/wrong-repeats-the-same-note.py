def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    o = c = 0
    for ch in s:
        if ch == "(":
            o += 1
        elif ch == ")":
            if o:
                o -= 1
            else:
                c += 1
    found = []

    def go(i, depth, o, c, text):
        if o > s[i:].count("(") or c > s[i:].count(")") or depth > s[i:].count(")") - c:
            return
        if i == n:
            found.append(text)
            return
        ch = s[i]
        if ch == "(" and o:
            go(i + 1, depth, o - 1, c, text)
        if ch == ")" and c:
            go(i + 1, depth, o, c - 1, text)
        if ch == ")" and depth == 0:
            return
        go(i + 1, depth + (ch == "(") - (ch == ")"), o, c, text + ch)

    go(0, 0, o, c, "")
    found.sort()
    print(len(found))
    print("\n".join(found))


import sys
main()
