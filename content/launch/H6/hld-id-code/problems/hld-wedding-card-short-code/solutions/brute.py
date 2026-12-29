WORTH = {}
for c in "23456789" + "ABCDEFGHJKLMNPQRSTUVWXYZ" + "abcdefghijkmnopqrstuvwxyz":
    WORTH[c] = len(WORTH)
LETTER = {v: c for c, v in WORTH.items()}


def write(n, width):
    places = width
    while 57 ** places <= n:
        places += 1
    out = ""
    for p in range(places - 1, -1, -1):
        out += LETTER[n // 57 ** p]
        n %= 57 ** p
    return out


q = int(input())
width = int(input())
for _ in range(q - 1):
    words = input().split()
    if words[0] == "code":
        print(write(int(words[1]), width))
        continue
    text = words[1] if len(words) > 1 else ""
    if any(c not in WORTH for c in text):
        print("bad")
        continue
    total = sum(WORTH[c] * 57 ** p for p, c in enumerate(reversed(text)))
    print(total if write(total, width) == text else "bad")
