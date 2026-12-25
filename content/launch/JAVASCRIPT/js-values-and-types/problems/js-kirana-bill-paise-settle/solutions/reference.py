import sys


def paise(word):
    rupees, rest = word.split(".")
    return int(rupees) * 100 + int(rest)


words = iter(sys.stdin.read().split())
for _ in range(int(next(words))):
    n = int(next(words))
    paid = paise(next(words))
    due = sum(paise(next(words)) for _ in range(n)) - paid
    if due == 0:
        print("EXACT")
    else:
        kind = "SHORT" if due > 0 else "CHANGE"
        r, p = divmod(abs(due), 100)
        print(f"{kind} {r}.{p:02d}")
