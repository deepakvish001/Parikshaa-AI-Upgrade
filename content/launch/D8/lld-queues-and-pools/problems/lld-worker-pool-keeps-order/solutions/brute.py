import sys


rows = sys.stdin.read().split("\n")
closed = False


def answers(words):
    return " ".join("!bad" + w[1:] if w[0] == "x" else str(2 * int(w.lstrip("w"))) for w in words) or "-"


for row in rows[1:1 + int(rows[0].split()[0])]:
    kind, *words = row.split()
    if kind == "close":
        closed = True
        print("left 0")
    elif closed:
        print("closed")
    elif kind == "run":
        print(answers(words))
    else:
        cut = words.index("/")
        print(answers(words[:cut]), "/", answers(words[cut + 1:]))
print("extra 0 left 0")
