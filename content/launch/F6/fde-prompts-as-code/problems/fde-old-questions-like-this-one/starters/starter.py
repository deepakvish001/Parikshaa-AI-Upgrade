import json

LITTLE = {"the", "a", "is", "are", "for", "of", "in", "we", "you", "do", "and", "to", "ka", "hai", "kya"}


def words(text):
    """The set of words that count, in small letters."""
    plain = "".join(c if c.isalnum() else " " for c in text.lower())
    return {w for w in plain.split() if w not in LITTLE}


def pick(question, library, k, per_kind):
    # TODO: put the library in order, take what fits, best one last
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(pick(case["question"], case["library"], case["k"], case["per_kind"])))


main()
