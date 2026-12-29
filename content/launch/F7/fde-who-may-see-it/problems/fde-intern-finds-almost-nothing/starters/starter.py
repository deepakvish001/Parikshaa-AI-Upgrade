import json


def search(files, person, words, k):
    # TODO: which files count at all, and when do you cut to k?
    return []


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(search(c["files"], c["person"], c["words"], c["k"])))


main()
