import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["client", "tax", "tax-year", "tax.type", "page", "Page", "sig", "Sig", "sign", "from", "a", "b", "ab", "a b", "\u0101bc", "city", "city/town", "z"]
values = ["", "1", "10", "2", "Jain & Sons", "Meera Stores", "26/118", "N\u0101gpur", "a+b", "x=y", "50%", "~me", "a_b-c.d", "\u0930\u093e\u092e", "Zed", "zed", "O'Neil (P)", "*"]
if kind == "close":
    names = ["tax", "tax-year", "tax.type", "tax year", "tax_year", "taxa", "tax/1", "\u0101bc", "Tax", "sig"]
    values = ["", "1", "10", "2", " ", "/", "~", "A", "a", "\u0101", "+", "-"]
def write(text, sp):
    out = ""
    for ch in text:
        if ch == " " and sp == "+":
            out += "+"
        elif (ch.isascii() and (ch.isalnum() or ch in "-._")) and rng.random() < 0.93:
            out += ch
        elif ch in "~*'()/" and rng.random() < 0.6:
            out += ch
        else:
            hexes = "".join("%%%02X" % x for x in ch.encode("utf-8"))
            out += hexes if rng.random() < 0.6 else hexes.lower()
    return out
for _ in range(t):
    pieces = []
    for _ in range(rng.randint(0, n)):
        name, value = rng.choice(names), rng.choice(values)
        sp = rng.choice(["+", "%20"])
        piece = write(name, sp) + "=" + write(value, sp)
        r = rng.random()
        if r < 0.08:
            piece = write(name, sp)
        elif r < 0.14:
            piece = ""
        elif r < 0.2:
            piece = write(name, sp) + "=x=y="
        pieces.append(piece)
        if rng.random() < 0.15:
            pieces.append(piece)
    print(json.dumps("&".join(pieces)[:0 if n == 0 else None]))
