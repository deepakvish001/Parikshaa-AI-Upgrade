import json

TITLES = {"mr", "mrs", "ms", "miss", "dr", "smt", "shri"}
CONSONANTS = set("bcdfghjklmnpqrstvwxz")


def tidy_name(raw):
    text = raw.replace(".", " ").lower().strip()
    for title in ("mrs", "mr", "miss", "ms", "dr", "smt", "shri"):
        if text.startswith(title):
            text = text[len(title):]
            break
    words = text.split()
    out = []
    for word in words:
        if 2 <= len(word) <= 3 and set(word) <= CONSONANTS and word != "md":
            out.extend(word)
        else:
            out.append(word)
    return " ".join(word.title() for word in out)


def main():
    for _ in range(int(input())):
        register = json.loads(input())
        print(json.dumps({"tidy": [tidy_name(raw) for raw in register["names"]]}, sort_keys=True, ensure_ascii=False))


main()
