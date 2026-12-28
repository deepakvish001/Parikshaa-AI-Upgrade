import sys


def inside(word, some):
    for other in some:
        if other.lower() == word.lower():
            return True
    return False


def drop_stop_words(words, stop, keep):
    left = []
    for word in words:
        if inside(word, keep) or not inside(word, stop):
            left.append(word)
    if len(words) == 0:
        return left, 0.0
    return left, len(left) / len(words)


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        words, stop, keep = [rows[1 + 3 * i + j].split()[1:] for j in range(3)]
        left, share = drop_stop_words(words, stop, keep)
        print(" ".join(left) if left else "-")
        print("%.6f" % share)


main()
