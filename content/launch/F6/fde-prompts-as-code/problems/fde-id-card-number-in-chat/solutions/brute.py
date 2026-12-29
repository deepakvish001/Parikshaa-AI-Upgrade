import json

DIGITS = "0123456789"
SHAPES = [("card", [4, 4, 4, 4]), ("id", [4, 4, 4]), ("phone", [5, 5])]


def groups(text, i, sizes):
    got = ""
    for g, size in enumerate(sizes):
        if g > 0 and text[i:i + 1] in (" ", "-"):
            i += 1
        part = text[i:i + size]
        if len(part) < size or any(c not in DIGITS for c in part):
            return None
        got += part
        i += size
    return None if text[i:i + 1] and text[i] in DIGITS else (got, i)


def number_at(text, i):
    if i > 0 and text[i - 1] in DIGITS:
        return None
    for kind, sizes in SHAPES:
        starts = [i]
        if kind == "phone" and text[i:i + 3] == "+91":
            starts = [i + 4] if text[i + 3:i + 4] in (" ", "-") else [i + 3]
        for s in starts:
            got = groups(text, s, sizes)
            if got and (kind != "phone" or got[0][0] in "6789"):
                return kind, got[0], got[1]
    return None


def hide(text, book):
    out, i = "", 0
    while i < len(text):
        hit = number_at(text, i)
        if hit is None:
            out += text[i]
            i += 1
            continue
        kind, digits, end = hit
        for name, k, d, _ in book:
            if (k, d) == (kind, digits):
                break
        else:
            name = "[%s %d]" % (kind, 1 + sum(1 for b in book if b[1] == kind))
            book.append((name, kind, digits, text[i:end]))
        out += name
        i = end
    return out


def back(reply, book):
    pieces = reply.split("[")
    out = pieces[0]
    for p in pieces[1:]:
        name, _, rest = p.partition("]")
        first = [b[3] for b in book if b[0] == "[" + name + "]"]
        if not first:
            return None
        out += first[0] + rest
    return out


for _ in range(int(input())):
    case, book, out = json.loads(input()), [], []
    for step in case["steps"]:
        if step[0] == "prompt":
            lines = ["%s: %s" % (f, step[1][f]) for f in case["may_go"] if step[1].get(f) is not None]
            out.append(hide("\n".join(lines + [step[2]]), book))
        else:
            out.append(back(step[1], book))
    print(json.dumps(out))
