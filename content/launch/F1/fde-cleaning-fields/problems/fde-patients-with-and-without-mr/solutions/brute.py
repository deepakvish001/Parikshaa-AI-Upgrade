import json

TITLES = ["mr", "mrs", "ms", "miss", "dr", "smt", "shri"]


def one(raw):
    words, word = [], ""
    for ch in raw + " ":
        if ch in " .":
            if word:
                words.append(word)
            word = ""
        else:
            word += ch
    at = 0
    while words[at].lower() in TITLES:
        at += 1
    out = ""
    for word in words[at:]:
        low = word.lower()
        vowels = sum(1 for ch in low if not ("b" <= ch <= "z" and ch not in "eiouy"))
        apart = 2 <= len(low) <= 3 and vowels == 0 and low != "md"
        big = True
        out += " "
        for i, ch in enumerate(low):
            if apart and i > 0:
                out += " "
            out += ch.upper() if big or apart else ch
            big = ch in "'-"
    return out[1:]


for _ in range(int(input())):
    print(json.dumps({"tidy": [one(x) for x in json.loads(input())["names"]]}, sort_keys=True, ensure_ascii=False))
