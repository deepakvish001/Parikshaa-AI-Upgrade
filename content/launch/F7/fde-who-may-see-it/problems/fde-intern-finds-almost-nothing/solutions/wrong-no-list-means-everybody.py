import json


def search(files, person, words, k):
    names = {person["name"], *person["groups"]}
    wanted = set(words)
    hits = []
    for f in files:
        if f.get("readers") and names.isdisjoint(f["readers"]):
            continue
        score = len(wanted & set(f["text"].split()))
        if score:
            hits.append((-score, f["id"]))
    hits.sort()
    return [i for _, i in hits[:k]]


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(search(c["files"], c["person"], c["words"], c["k"])))


main()
