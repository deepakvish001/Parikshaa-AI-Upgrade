import sys
import re
import numpy as np

RUN = re.compile(r"[A-Za-z0-9._@-]+")
DIGITS = re.compile(r"(\+?)([0-9]+)")


def mask_line(text):
    counts = [0, 0]

    def email(m):
        run = m.group(0)
        core = run.rstrip(".")
        tail = run[len(core):]
        if core.count("@") == 1:
            user, host = core.split("@")
            pieces = host.split(".")
            if user and len(pieces) >= 2 and all(p.isascii() and p.isalnum() for p in pieces):
                counts[0] += 1
                return "<EMAIL>" + tail
        return run

    def phone(m):
        plus, d = m.group(1), m.group(2)
        if plus and len(d) == 12 and d.startswith("91") and d[2] in "6789":
            counts[1] += 1
            return "<PHONE>"
        if len(d) == 10 and d[0] in "6789":
            counts[1] += 1
            return plus + "<PHONE>"
        return m.group(0)

    text = RUN.sub(email, text)
    text = re.sub(r"\+91[6-9][0-9]{9}|[6-9][0-9]{9}", "<PHONE>", text)
    counts[1] = text.count("<PHONE>")
    return text, counts[0], counts[1]


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        e = p = 0
        for row in data[at + 1:at + 1 + k]:
            masked, a, b = mask_line(row)
            print(masked)
            e += a
            p += b
        print(e, p)
        at += 1 + k


main()
