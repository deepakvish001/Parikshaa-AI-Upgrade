import json

SAFE = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~"


def again(text):
    out, i = [], 0
    while i < len(text):
        if text[i] == "%":
            byte, i = int(text[i + 1:i + 3], 16), i + 3
        else:
            byte, i = (32 if text[i] == "+" else ord(text[i])), i + 1
        out.append(chr(byte) if byte in SAFE else "%%%02X" % byte)
    return "".join(out)


def before(x, y):
    if x[0] != y[0]:
        return x[0] < y[0]
    return x[1] < y[1]


for _ in range(int(input())):
    fields = []
    for piece in json.loads(input()).split("&"):
        if piece == "":
            continue
        at = piece.find("=")
        field = (again(piece), "") if at < 0 else (again(piece[:at]), again(piece[at + 1:]))
        if field[0] == "sig":
            continue
        i = 0
        while i < len(fields) and not before(field, fields[i]):
            i += 1
        fields.insert(i, field)
    print(json.dumps("&".join(a + "=" + b for a, b in fields)))
