import json

SOUNDS = [("ksh", "x"), ("ph", "f"), ("ee", "i"), ("oo", "u"), ("w", "v"), ("z", "j"), ("y", "i"), ("au", "o"), ("ou", "o"), ("ov", "o")]
TITLES = {"shri", "smt", "km", "dr"}


def alike(a, b):
    def words(name):
        plain = "".join(c if "a" <= c <= "z" else " " for c in name.lower())
        return [w for w in plain.split() if w not in TITLES]

    def key(word):
        for old, new in SOUNDS:
            word = word.replace(old, new)
        word = word[0] + word[1:].replace("h", "")
        return "".join(c for i, c in enumerate(word) if i == 0 or c != word[i - 1])

    def close(x, y):
        if x == y:
            return True
        if len(x) < 5 or len(y) < 5 or x[0] != y[0] or x[-1] != y[-1]:
            return False
        if len(x) > len(y):
            x, y = y, x
        at = next((i for i in range(len(x)) if x[i] != y[i]), len(x))
        if len(y) == len(x) + 1:
            return x[at:] == y[at + 1:]
        return len(x) == len(y) and (x[at + 1:] == y[at + 1:] or x[at:at + 2] == y[at:at + 2][::-1] and x[at + 2:] == y[at + 2:])

    first, second = words(a), words(b)
    if not first or len(first) != len(second):
        return False
    return all(close(key(x), key(y)) for x, y in zip(first, second))


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        hits = [i for i, other in enumerate(case["shop"], 1) if alike(case["name"], other)]
        print(json.dumps({"alike": hits}))


main()
