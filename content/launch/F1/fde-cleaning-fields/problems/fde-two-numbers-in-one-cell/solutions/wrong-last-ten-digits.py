import json
import re


def read_phones(cell, std):
    out = []
    for piece in re.split("[/,;]", cell):
        ext = None
        m = re.search(r"(?:extn|ext|x)\.? *([0-9]{1,5}) *$", piece, re.IGNORECASE)
        if m:
            ext, piece = m.group(1), piece[:m.start()]
        typed = digits = re.sub("[^0-9]", "", piece)
        digits = digits[-10:]
        if digits == typed and len(std) + len(digits) == 10:
            digits = std + digits
        elif len(digits) != 10 or digits[0] == "0":
            continue
        number = "+91" + digits
        if number not in [p["number"] for p in out]:
            out.append({"number": number, "ext": ext})
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps({"phones": [read_phones(cell, case["std"]) for cell in case["cells"]]}, sort_keys=True))


main()
