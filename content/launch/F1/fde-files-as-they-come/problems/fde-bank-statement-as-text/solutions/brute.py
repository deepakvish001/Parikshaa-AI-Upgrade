import json


def is_date(word):
    return len(word) == 10 and [i for i, ch in enumerate(word) if ch == "/"] == [2, 5] and word.replace("/", "").isdigit()


def is_amount(word):
    whole, dot, small = word.partition(".")
    return dot == "." and len(small) == 2 and small.isdigit() and whole != "" and set(whole) <= set("0123456789,")


def begins(words):
    return len(words) >= 3 and is_date(words[0]) and words[-1] in ("CR", "DR") and is_amount(words[-2])


def statement(text):
    lines = [line.split() for line in text.split("\n")]
    for i, words in enumerate(lines):
        if words and words[0].startswith("***"):
            lines = lines[:i]
            break
    kept = []
    for words in lines:
        page = len(words) == 4 and words[0] == "Page" and words[1].isdigit() and words[2] == "of" and words[3].isdigit()
        if words and not page and words != ["Date", "Particulars", "Amount"]:
            kept.append(words)
    starts = [i for i, words in enumerate(kept) if begins(words)]
    out = []
    for a, b in zip(starts, starts[1:] + [len(kept)]):
        first = kept[a]
        rest = [word for words in kept[a + 1:b] for word in words]
        out.append({"date": first[0], "text": " ".join(first[1:-2] + rest), "amount": " ".join(first[-2:])})
    return out


for _ in range(int(input())):
    print(json.dumps(statement(json.loads(input())["text"]), sort_keys=True))
