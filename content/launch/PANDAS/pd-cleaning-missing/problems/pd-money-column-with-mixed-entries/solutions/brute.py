import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    total = bad = 0
    for _ in range(int(next(d))):
        cell = next(d)
        text = ""
        for ch in cell:
            if ch != ",":
                text += ch
        if text[:2] == "Rs":
            text = text[2:]
        good = text != ""
        for ch in text:
            if ch not in "0123456789":
                good = False
        if good:
            total += int(text)
        else:
            bad += 1
    print(total, bad)
