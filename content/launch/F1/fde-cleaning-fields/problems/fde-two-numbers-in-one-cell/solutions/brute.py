import json


def one(piece, std):
    text = piece.lower().rstrip(" ")
    ext, k = None, len(text)
    while k > 0 and text[k - 1] in "0123456789":
        k -= 1
    tail, head = text[k:], text[:k].rstrip(" ")
    head = head[:-1].rstrip(" ") if head.endswith(".") else head
    if 1 <= len(tail) <= 5:
        for word in ("extn", "ext", "x"):
            if head.endswith(word):
                ext, text = tail, head[: -len(word)]
                break
    digits = [ch for ch in text if ch in "0123456789"]
    digits = "".join(digits)
    n = digits[-10:]
    if len(n) == 10 and n[0] != "0":
        ways = ["91" + n, "910" + n]
        if "+" not in text:
            ways += [n, "0" + n, "0091" + n, "00910" + n]
        if digits in ways:
            return "+91" + n, ext
    if "+" not in text and digits[:1] != "0" and len(digits) + len(std) == 10:
        return "+91" + std + digits, ext
    return None


for _ in range(int(input())):
    case = json.loads(input())
    phones = []
    for cell in case["cells"]:
        found = {}
        for piece in cell.replace(",", "/").replace(";", "/").split("/"):
            got = one(piece, case["std"])
            if got is not None:
                found.setdefault(got[0], got[1])
        phones.append([{"number": a, "ext": b} for a, b in found.items()])
    print(json.dumps({"phones": phones}, sort_keys=True))
