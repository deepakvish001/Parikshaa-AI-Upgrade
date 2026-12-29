import json

GROUPS = [{"0", "O", "Q"}, {"1", "I", "l"}, {"5", "S"}, {"8", "B"}, {"2", "Z"}]


def can_be(word, code):
    if len(word) != len(code):
        return False
    for a, b in zip(word, code):
        if a != b and not any(a in g and b in g for g in GROUPS):
            return False
    return True


for _ in range(int(input())):
    case = json.loads(input())
    out, ask = [], []
    for word in case["text"].split(" "):
        a, b = 0, len(word)
        while a < b and word[a] in ".,;:()":
            a += 1
        while b > a and word[b - 1] in ".,;:()":
            b -= 1
        core = word[a:b]
        fits = sorted(c for c in case["codes"] if can_be(core, c))
        if core not in fits and len(fits) == 1:
            core = fits[0]
        elif core not in fits and len(fits) > 1 and [core, fits] not in ask:
            ask.append([core, fits])
        out.append(word[:a] + core + word[b:])
    print(json.dumps({"text": " ".join(out), "ask": ask}, sort_keys=True))
