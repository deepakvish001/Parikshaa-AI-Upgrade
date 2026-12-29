import json


def tell_member(results, texts, lang, ref):
    # TODO: choose the text for the member, or None
    return None


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps({"say": tell_member(c["results"], c["texts"], c["lang"], c["ref"])}, sort_keys=True))


main()
