import sys

SHOWN = {"nan": "NaN", "blank": ""}


def main():
    lines = sys.stdin.read().split("\n")
    d, q = map(int, lines[0].split())
    drawers = [line.split() for line in lines[1:d + 1]]
    steps = [0] * d
    seen = [[False] * d, [False] * d]
    out = []
    for line in lines[d + 1:d + q + 1]:
        op, x = line.split()
        if op == "step":
            steps[int(x) - 1] += 1
            continue
        mine = seen[int(x) - 1]
        words = []
        for i, (kind, value) in enumerate(drawers):
            done = steps[i]
            full = "=" + SHOWN.get(value, value)
            if kind == "let":
                word = "later" if done == 0 else "empty" if done == 1 else full
            elif kind == "const":
                word = "later" if done == 0 else full
            elif kind == "var":
                word = "empty" if done == 0 else full
            else:
                word = "later" if done == 0 else "broken"
            opened = mine[i] and word != "later"
            mine[i] = word == "later"
            words.append(word + "*" if opened else word)
        out.append(" ".join(words))
    print("\n".join(out))


main()
