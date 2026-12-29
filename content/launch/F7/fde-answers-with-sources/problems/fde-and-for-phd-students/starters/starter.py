import json
import re


def finder(names):
    """The university's word list as a function: which names stand in a text, in order."""
    def named(text):
        plain = " " + " ".join(re.findall(r"[a-z0-9-]+", text.lower())) + " "
        found = {}
        for kind, words in names.items():
            at = [(plain.find(f" {w} "), w) for w in words]
            found[kind] = [w for place, w in sorted(at) if place >= 0]
        return found

    return named


def stand_alone(talk, gap, named):
    # TODO: what does the last message still leave out?
    return {"choose": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(stand_alone(case["talk"], case["gap"], finder(case["names"])), sort_keys=True))


main()
