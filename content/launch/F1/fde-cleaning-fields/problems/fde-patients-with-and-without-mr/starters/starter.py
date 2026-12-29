import json

TITLES = {"mr", "mrs", "ms", "miss", "dr", "smt", "shri"}
CONSONANTS = set("bcdfghjklmnpqrstvwxz")


def tidy_name(raw):
    # TODO: one form for every way of writing a name
    return raw.title()


def main():
    for _ in range(int(input())):
        register = json.loads(input())
        print(json.dumps({"tidy": [tidy_name(raw) for raw in register["names"]]}, sort_keys=True, ensure_ascii=False))


main()
