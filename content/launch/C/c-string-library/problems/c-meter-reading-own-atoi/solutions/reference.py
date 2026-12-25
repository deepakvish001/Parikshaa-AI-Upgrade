import sys


def judge(text, lo, hi):
    body = text.strip(" ")
    sign = 1
    if body[:1] in ("+", "-"):
        sign = -1 if body[0] == "-" else 1
        body = body[1:]
    if body == "" or any(c not in "0123456789" for c in body):
        return "BAD"
    body = body.lstrip("0") or "0"
    if len(body) > 30:
        return "RANGE"
    number = sign * int(body)
    if number < lo or number > hi:
        return "RANGE"
    return "OK %d" % number


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        lo, hi = map(int, rows[1 + 2 * i].split())
        print(judge(rows[2 + 2 * i][1:-1], lo, hi))


main()
