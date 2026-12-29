import json
import unicodedata


def find_orders(text, rules):
    text = unicodedata.normalize("NFKC", text)
    text = "".join(c for c in text if unicodedata.category(c) != "Cf").lower()
    words = "".join(c if c.isalnum() else " " for c in text).split()
    out = []
    for rule in rules:
        steps, gap = [set(s) for s in rule["steps"]], rule["gap"]
        for start, word in enumerate(words):
            if word not in steps[0]:
                continue
            places = {start}
            for step in steps[1:]:
                places = {j for i in places for j in range(i + 1, min(len(words), i + gap + 2)) if words[j] in step}
                places = {min(places)} if places else places
            if places:
                out.append([rule["name"], " ".join(words[start:min(places) + 1])])
                break
    return out


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(find_orders(c["text"], c["rules"]), sort_keys=True))


main()
