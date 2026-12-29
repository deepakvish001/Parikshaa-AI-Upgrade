import json

LET = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ")
DIG = set("0123456789")


def email(s, i):
    j = i
    while j < len(s) and (s[j] in LET or s[j] in DIG or s[j] in "._+-"):
        j += 1
    if j == i or j == len(s) or s[j] != "@":
        return None
    end, parts = j, 0
    while True:
        k = end + 1
        while k < len(s) and (s[k] in LET or s[k] in DIG or s[k] == "-"):
            k += 1
        if k == end + 1:
            break
        parts, end = parts + 1, k
        if k == len(s) or s[k] != ".":
            break
    return (end, "[email]") if parts >= 2 else None


def phone(s, i):
    if i and s[i - 1] in DIG:
        return None
    j = i
    if s[i:i + 3] == "+91":
        j = i + 3
        if s[j:j + 1] in (" ", "-"):
            j += 1
    got = ""
    while j < len(s) and len(got) < 10:
        if s[j] in DIG:
            got += s[j]
        elif not (len(got) == 5 and s[j] in " -" and s[j - 1] in DIG):
            return None
        j += 1
    if len(got) < 10 or got[0] not in "6789" or s[j:j + 1] in DIG:
        return None
    return j, "[phone .." + got[-3:] + "]"


def pan(s, i):
    w = s[i:i + 10]
    if len(w) < 10 or not all(c in (DIG if 5 <= k < 9 else LET) for k, c in enumerate(w)):
        return None
    around = s[i - 1:i] + s[i + 10:i + 11]
    return None if any(c in LET or c in DIG for c in around) else (i + 10, "[PAN]")


def walk(s, find):
    out, i = "", 0
    while i < len(s):
        hit = find(s, i)
        if hit:
            i, new = hit
            out += new
        else:
            out += s[i]
            i += 1
    return out


for _ in range(int(input())):
    s = json.loads(input())["text"]
    for find in (email, phone, pan):
        s = walk(s, find)
    print(json.dumps({"text": s}))
