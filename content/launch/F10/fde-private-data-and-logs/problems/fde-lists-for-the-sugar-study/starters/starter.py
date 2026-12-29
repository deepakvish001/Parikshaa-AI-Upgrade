import hashlib
import hmac
import json


def study_rows(rows, study, seal):
    # TODO: who is each row, and what may go out?
    return []


def sealer(word):
    """A keyed code: without the word nobody can work out the code of a phone number."""
    return lambda text: hmac.new(word.encode(), text.encode(), hashlib.sha256).hexdigest()[:12]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = study_rows(case["rows"], case["study"], sealer(case["word"]))
        print(json.dumps(out, sort_keys=True))


main()
