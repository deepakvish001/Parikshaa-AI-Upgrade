import json


def day(case):
    left = {}
    for row in case["rows"]:
        digits = "".join(ch for ch in row["qty"] if ch in "-0123456789")
        left.setdefault(row["item"], []).append(int(digits))
    left = {item: sum(parts) for item, parts in left.items()}
    out = []
    while left and len(out) < case["top"]:
        best = None
        for item, n in left.items():
            if best is None or n > left[best] or (n == left[best] and item < best):
                best = item
        n = left.pop(best)
        size = str(abs(n))
        if len(size) > 3:
            size = size[:-3] + "," + size[-3:]
        out.append([best, ("-" if n < 0 else "") + size])
    return out


for _ in range(int(input())):
    print(json.dumps(day(json.loads(input()))))
