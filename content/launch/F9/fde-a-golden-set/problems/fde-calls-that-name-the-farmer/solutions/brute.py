import json


def one(word, name, village):
    i, j = 0, len(word)
    while i < j and word[i] in ".,?!":
        i += 1
    while j > i and word[j - 1] in ".,?!":
        j -= 1
    mid = word[i:j].lower()
    new = None
    digits = [ch for ch in mid if ch not in "+-"]
    if len(digits) >= 10 and all(ch in "0123456789" for ch in digits):
        new = "[number]"
    if village and mid == village.lower():
        new = "[village]"
    if name:
        for part in name.split(" "):
            if mid == part.lower():
                new = "[name]"
    return word if new is None else word[:i] + new + word[j:]


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(" ".join(one(w, c["name"], c["village"]) for w in c["text"].split(" "))))
