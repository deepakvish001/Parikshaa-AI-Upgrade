import json

D = "0123456789"


def number(s):
    s = s[1:] if s[0] == "-" else s
    bits = s.split(".")
    if len(bits) > 2 or any(b == "" or any(ch not in D for ch in b) for b in bits):
        return None
    if bits[0][0] == "0" and bits[0] != "0":
        return None
    return bits


def is_date(s):
    return "".join("9" if ch in D else ch for ch in s) == "9999-99-99"


def grow(col, cells):
    kind = col["kind"]
    if kind == "date" and all(is_date(c) for c in cells):
        return col
    if kind in ("whole", "decimal") and all(number(c) for c in cells):
        a = col["digits"] - col.get("places", 0)
        b = col.get("places", 0)
        again = True
        while again:
            again = False
            for c in cells:
                bits = number(c)
                if len(bits[0]) > a:
                    a, again = a + 1, True
                if len(bits) == 2 and len(bits[1]) > b:
                    b, again = b + 1, True
        return {"kind": "whole", "digits": a} if b == 0 else {"kind": "decimal", "digits": a + b, "places": b}
    longest = {"whole": "-" + "9" * col.get("digits", 0), "decimal": "-." + "9" * col.get("digits", 0), "date": "9999-99-99", "text": "x" * col.get("length", 0)}[kind]
    n = len(longest)
    while any(len(c) > n for c in cells):
        n += 1
    return {"kind": "text", "length": n}


for _ in range(int(input())):
    case = json.loads(input())
    cells = [c for c in case["values"] if c]
    print(json.dumps(grow(case["column"], cells), sort_keys=True))
