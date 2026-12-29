import json


def search(files, person, words, k):
    names = {person["name"], *person["groups"]}
    wanted = set(words)
    hits = []
    for f in files:
        score = len(wanted & set(f["text"].split()))
        if score:
            hits.append((-score, f["id"]))
    hits.sort()
    readers = {f["id"]: f.get("readers") or [] for f in files}
    return [i for _, i in hits[:k] if not names.isdisjoint(readers[i])]


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(search(c["files"], c["person"], c["words"], c["k"])))


main()
