import re
import sys

NEED = {"POST": 4, "HOLD": 3, "CANCEL": 2}


def run(text):
    f = [part.strip(" ") for part in text.split(";")]
    cmd = f[0]
    if cmd not in NEED:
        return "ERR 1", 0
    if len(f) != NEED[cmd]:
        return "ERR 2", 0
    if cmd == "POST" and not re.fullmatch(r"[A-Za-z ]{1,15}", f[1]):
        return "ERR 3", 0
    pin = f[2] if cmd == "POST" else f[1]
    if not re.fullmatch(r"[1-9][0-9]{5}", pin):
        return "ERR 4", 0
    if cmd == "CANCEL":
        return "CANCEL " + pin, 0
    digits = f[-1]
    top = 35000 if cmd == "POST" else 30
    if not re.fullmatch(r"[0-9]+", digits):
        return "ERR 5", 0
    short = digits.lstrip("0")
    if short == "" or len(short) > 6 or int(short) > top:
        return "ERR 5", 0
    if cmd == "POST":
        return "POST [%s] %s %d" % (f[1], pin, int(short)), int(short)
    return "HOLD %s %d" % (pin, int(short)), 0


def main():
    rows = sys.stdin.read().split("\n")
    total = 0
    for row in rows[1:int(rows[0]) + 1]:
        text, grams = run(row[1:-1])
        total += grams
        print(text)
    print("total", total)


main()
