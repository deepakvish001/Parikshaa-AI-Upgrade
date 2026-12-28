import sys


def is_letter_or_digit(ch):
    return ("a" <= ch <= "z") or ("A" <= ch <= "Z") or ("0" <= ch <= "9")


def is_addr(ch):
    return is_letter_or_digit(ch) or ch in "._-@"


def mask_line(text):
    out = ""
    emails = 0
    i = 0
    n = len(text)
    while i < n:
        if not is_addr(text[i]):
            out += text[i]
            i += 1
            continue
        j = i
        while j < n and is_addr(text[j]):
            j += 1
        run = text[i:j]
        k = len(run)
        while k > 0 and run[k - 1] == ".":
            k -= 1
        core, tail = run[:k], run[k:]
        ok = False
        if core.count("@") == 1:
            at = core.index("@")
            user, host = core[:at], core[at + 1:]
            pieces = host.split(".")
            ok = len(user) > 0 and len(pieces) >= 2
            for p in pieces:
                if p == "":
                    ok = False
                for ch in p:
                    if not is_letter_or_digit(ch):
                        ok = False
        if ok:
            out += "<EMAIL>" + tail
            emails += 1
        else:
            out += run
        i = j
    s = out
    res = ""
    phones = 0
    i = 0
    n = len(s)
    while i < n:
        if not ("0" <= s[i] <= "9"):
            res += s[i]
            i += 1
            continue
        j = i
        while j < n and "0" <= s[j] <= "9":
            j += 1
        d = s[i:j]
        if len(d) == 12 and d[0] == "9" and d[1] == "1" and d[2] in "6789" and i > 0 and s[i - 1] == "+":
            res = res[:-1] + "<PHONE>"
            phones += 1
        elif len(d) == 10 and d[0] in "6789":
            res += "<PHONE>"
            phones += 1
        else:
            res += d
        i = j
    return res, emails, phones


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
