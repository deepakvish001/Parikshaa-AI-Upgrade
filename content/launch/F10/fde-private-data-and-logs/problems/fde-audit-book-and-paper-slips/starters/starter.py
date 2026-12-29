import hashlib
import json


def digest_of(body):
    return hashlib.sha256(json.dumps(body, sort_keys=True).encode()).hexdigest()[:12]


def seal_of(prev, n, digest):
    return digest_of([prev, n, digest])


def check_book(lines, slips, emptied, start, digest_of, seal_of):
    # TODO: what is wrong, between which slips, and how far is it proven?
    return {"findings": [], "window": None, "proven": 0}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = check_book(c["lines"], c["slips"], set(c["emptied"]), c["start"], digest_of, seal_of)
        print(json.dumps(out, sort_keys=True))


main()
