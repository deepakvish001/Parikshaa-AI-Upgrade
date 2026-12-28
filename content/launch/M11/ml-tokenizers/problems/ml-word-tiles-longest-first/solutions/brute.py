import sys


def stamp_word(word, stamps, limit):
    if len(word) > limit:
        return [len(stamps)]
    ids, at = [], 0
    while at < len(word):
        best, size = -1, 0
        for k, stamp in enumerate(stamps):
            inside = stamp.startswith("##")
            letters = stamp[2:] if inside else stamp
            if inside == (at > 0) and len(letters) > size and word.startswith(letters, at):
                best, size = k, len(letters)
        if best < 0:
            return [len(stamps)]
        ids.append(best)
        at += size
    return ids


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        v, m, limit = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        stamps, words = data[at:at + v], data[at + v:at + v + m]
        at += v + m
        for word in words:
            ids = stamp_word(word, stamps, limit)
            print(len(ids), *ids)


main()
