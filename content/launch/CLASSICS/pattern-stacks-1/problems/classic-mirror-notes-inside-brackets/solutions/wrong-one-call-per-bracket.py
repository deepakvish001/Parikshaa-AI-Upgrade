import sys

s = sys.stdin.read().strip()


def decode(at):
    parts = []
    while at < len(s) and s[at] != ")":
        if s[at] == "(":
            inner, at = decode(at + 1)
            parts.append(inner[::-1])
        else:
            parts.append(s[at])
        at += 1
    return "".join(parts), at


print(decode(0)[0])
