import json


def cells_of(text):
    """Every row of the sheet, read letter by letter."""
    rows, row, cell, quoted, i = [], [], "", False, 0
    while i < len(text):
        c = text[i]
        if quoted:
            if c == '"' and text[i + 1:i + 2] == '"':
                cell += '"'
                i += 1
            elif c == '"':
                quoted = False
            else:
                cell += c
        elif c == '"' and cell == "":
            quoted = True
        elif c == ";" or c == "\n":
            row.append(cell)
            cell = ""
            if c == "\n":
                rows.append(row)
                row = []
        else:
            cell += c
        i += 1
    if row or cell:
        rows.append(row + [cell])
    return rows


def digits(text, most):
    return 1 <= len(text) <= most and all(c in "0123456789" for c in text)


def real_day(text):
    parts = text.replace("-", "/").split("/")
    if len(parts) != 3 or not (digits(parts[0], 2) and digits(parts[1], 2) and digits(parts[2], 4) and len(parts[2]) == 4):
        return None
    d, m, y = map(int, parts)
    leap = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
    if y < 1 or not 1 <= m <= 12 or not 1 <= d <= [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]:
        return None
    return "%04d-%02d-%02d" % (y, m, d)


def read_export(text):
    place_of, good, bad = {}, [], []
    for number, raw in enumerate(cells_of(text)):
        row = [" ".join(c.split()) for c in raw]
        small = [c.lower() for c in row]
        if "stand" in small and "cycles" in small:
            place_of = {name: small.index(name) for name in ("stand", "place", "permit", "valid till", "cycles")}
            continue
        if not place_of or "".join(row) == "":
            continue
        stand, place, permit, till, cycles = [row[k] if k < len(row) else "" for k in place_of.values()]
        if stand.lower()[:5] == "total":
            continue
        s = stand.upper()
        if s[:1] == "S":
            s = s[1:]
            if s[:1] in ("-", " "):
                s = s[1:]
        code = "S-" + s.zfill(3) if digits(s, 3) else None
        why = [] if code else ["stand"]
        if permit in ("", "-"):
            permit = till = None
        else:
            p = permit.upper()
            tail = p[2:].lstrip("- ") if p[2:3] in ("-", " ") and p[3:4] not in ("-", " ") else p[2:]
            if p[:2] != "CP" or len(tail) != 3 or not digits(tail, 3):
                why.append("permit")
            permit, till = "CP-" + tail, real_day(till)
            if till is None:
                why.append("valid_till")
        if not digits(cycles, 3):
            why.append("cycles")
        if why:
            bad.append({"row": number + 1, "stand": code, "why": why})
        else:
            good.append((code, {"place": place, "permit": permit, "valid_till": till, "cycles": int(cycles)}))
    return {"stands": dict(good), "bad": bad}


def main():
    for _ in range(int(input())):
        result = read_export(json.loads(input())["export"])
        bad = [{"row": b["row"], "stand": b["stand"], "why": sorted(b["why"])} for b in result["bad"]]
        print(json.dumps({"stands": result["stands"], "bad": sorted(bad, key=lambda b: b["row"])}, sort_keys=True))


main()
