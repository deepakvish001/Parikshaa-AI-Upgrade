import json

STAY = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.~"


def enc(x):
    out = ""
    for b in str(x).encode("utf-8"):
        out += chr(b) if b in STAY else "%" + "0123456789ABCDEF"[b // 16] + "0123456789ABCDEF"[b % 16]
    return out


for _ in range(int(input())):
    c = json.loads(input())
    link = c["base"][:-1] if c["base"][-1] == "/" else c["base"]
    for part in c["path"]:
        link += "/" + enc(part)
    sign = "?"
    for name, value in c["params"]:
        for item in value if type(value) is list else [value]:
            if item is None:
                continue
            if item is True:
                item = "true"
            if item is False:
                item = "false"
            link += sign + enc(name) + "=" + enc(item)
            sign = "&"
    print(json.dumps({"link": link}))
