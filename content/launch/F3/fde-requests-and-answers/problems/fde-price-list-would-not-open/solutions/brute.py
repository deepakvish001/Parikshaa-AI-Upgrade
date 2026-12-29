import json
import re


def size(text):
    n = 0
    for ch in text:
        c = ord(ch)
        n += 1 if c < 128 else 2 if c < 2048 else 3 if c < 65536 else 4
    return n


def unpack(text, again):
    try:
        value = json.JSONDecoder().decode(text)
    except ValueError:
        return None
    if type(value) in (dict, list):
        return [value]
    return unpack(value, False) if again and type(value) is str else None


def judge(body, length):
    if length is not None and size(body) < length:
        return {"kind": "cut", "got": size(body), "of": length}
    clean = re.fullmatch(r"\ufeff?[ \t\r\n]*(.*?)[ \t\r\n]*", body, re.S).group(1)
    if clean == "":
        return {"kind": "empty"}
    if clean[0] == "<":
        m = re.search(r"<title>(.*?)</title>", clean, re.S | re.I)
        return {"kind": "page", "title": (re.sub(r"\s+", " ", m.group(1)).strip() or None) if m else None}
    found = unpack(clean, True)
    return {"kind": "data", "data": found[0]} if found else {"kind": "broken", "start": clean[:30]}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(judge(c["body"], c["length"]), sort_keys=True))
