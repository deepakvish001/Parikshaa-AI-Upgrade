import json
import re

FORMS = (
    r"(?P<EMAIL>[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)"
    r"|(?P<PHONE>(?<![0-9])(?:\+91[ -]?)?[6-9][0-9]{4}[ -]?[0-9]{5}(?![0-9]))"
    r"|(?P<PAN>(?<![A-Za-z0-9])[A-Za-z]{5}[0-9]{4}[A-Za-z](?![A-Za-z0-9]))"
)


def spans(text):
    return [(m.start(), m.end(), m.lastgroup) for m in re.finditer(FORMS, text)]


def same(kind, a, b):
    if kind == "PHONE":
        return [c for c in a if c.isdigit()][-10:] == [c for c in b if c.isdigit()][-10:]
    return a.upper() == b.upper()


def replay(messages):
    known, typed, sent = [], "", ""
    for text in messages:
        typed += "\n" + text.upper()
        sent, at = "", 0
        for a, b, kind in spans(text):
            tag = next((g for k, v, g in known if k == kind and same(k, v, text[a:b])), None)
            if tag is None:
                n = 1
                while "[%s_%d]" % (kind, n) in typed or any(g == "[%s_%d]" % (kind, n) for _, _, g in known):
                    n += 1
                tag = "[%s_%d]" % (kind, n)
                known.append((kind, text[a:b], tag))
            sent += text[at:a] + tag
            at = b
        sent += text[at:]
    return known, sent


def back(reply, known):
    out, i, starts = "", 0, {a: b for a, b, _ in spans(reply)}
    while i < len(reply):
        if i in starts:
            out, i = out + "[hidden]", starts[i]
            continue
        close = reply.find("]", i)
        body = reply[i + 1:close].upper().split("_") if reply[i] == "[" and close > 0 else []
        if len(body) == 2 and body[0] in ("PHONE", "EMAIL", "PAN") and re.fullmatch("[0-9]+", body[1]):
            tag = reply[i:close + 1].upper()
            out += next((v for _, v, g in known if g == tag), "[hidden]")
            i = close + 1
            continue
        out += reply[i]
        i += 1
    return out


for _ in range(int(input())):
    c = json.loads(input())
    sent, seen = [], []
    for k in range(len(c["messages"])):
        known, text = replay(c["messages"][:k + 1])
        sent.append(text)
        seen.append(back(c["replies"][k], known))
    print(json.dumps({"sent": sent, "seen": seen}, sort_keys=True))
