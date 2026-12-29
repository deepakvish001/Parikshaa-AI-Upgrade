import json


def read_sheet(rows):
    def text(value):
        return " ".join((value or "").split()).lower()

    def phone(value):
        digits = "".join(c for c in str(value or "") if c in "0123456789")
        return digits[-10:] if len(digits) >= 10 else ""

    written, cleaned = set(), set()
    out = {"pasted": 0, "cleaned": 0, "kept": []}
    for number, row in enumerate(rows, 1):
        exact = (row["name"], row["phone"], row["camp"])
        key = (text(row["name"]), phone(row["phone"]), text(row["camp"]))
        sure = key[0] != "" and key[1] != ""
        if exact in written:
            out["pasted"] += 1
        elif sure and key in cleaned:
            out["cleaned"] += 1
        else:
            out["kept"].append(number)
            written.add(exact)
            cleaned.add(key)
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["rows"]), sort_keys=True))


main()
