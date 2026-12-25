import sys


def main():
    rows = sys.stdin.read().splitlines()[1:]
    counters = {"1": {}, "2": {}}
    for row in rows:
        word = row.split()
        holes = counters[word[1]]
        if word[0] == "put":
            holes.setdefault(word[2], []).append(word[3])
        elif word[0] == "areas":
            print(len(holes))
        else:
            if word[0] == "take":
                letters = holes.pop(word[2], [])
            else:
                letters = holes.get(word[2], [])
            print(" ".join(letters) or "empty")


main()
