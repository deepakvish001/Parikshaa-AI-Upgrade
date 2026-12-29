import json

SOUNDS = [("ksh", "x"), ("ph", "f"), ("ee", "i"), ("oo", "u"), ("w", "v"), ("z", "j"), ("y", "i"), ("au", "o"), ("ou", "o"), ("ov", "o")]
TITLES = {"shri", "smt", "km", "dr"}


def alike(a, b):
    # TODO: words, keys, and then word by word
    return False


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        hits = [i for i, other in enumerate(case["shop"], 1) if alike(case["name"], other)]
        print(json.dumps({"alike": hits}))


main()
