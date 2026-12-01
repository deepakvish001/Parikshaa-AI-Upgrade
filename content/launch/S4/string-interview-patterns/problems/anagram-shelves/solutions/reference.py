import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]
    # key = the letters of the word in sorted order: 2 words are anagrams exactly when their keys are equal
    shelves = {}
    for w in words:
        key = "".join(sorted(w))
        shelf = shelves.setdefault(key, [])
        shelf.append(w)  # viz: key
    groups = [sorted(g) for g in shelves.values()]   # inside a shelf: sorted, repeats kept
    groups.sort(key=lambda g: g[0])                  # shelves ordered by their first (smallest) word
    out = [str(len(groups))]
    for g in groups:
        out.append(" ".join(g))  # viz: shelf
    sys.stdout.write("\n".join(out) + "\n")


main()
