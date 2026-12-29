import json
import re
import unicodedata

FAR = 10 ** 9


def plain(text):
    text = unicodedata.normalize("NFKC", text)
    kept = "".join(c for c in text if unicodedata.category(c) != "Cf").lower()
    return re.findall(r"[^\W_]+", kept)


for _ in range(int(input())):
    c = json.loads(input())
    words, out = plain(c["text"]), []
    n = len(words)
    for rule in c["rules"]:
        end = [i if words[i] in rule["steps"][-1] else FAR for i in range(n)]
        for step in reversed(rule["steps"][:-1]):
            end = [min(end[i + 1:i + 2 + rule["gap"]], default=FAR) if words[i] in step else FAR for i in range(n)]
        for i in range(n):
            if end[i] < FAR:
                out.append([rule["name"], " ".join(words[i:end[i] + 1])])
                break
    print(json.dumps(out))
