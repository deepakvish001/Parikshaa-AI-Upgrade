import sys

LIMIT = 160


def count_parts(words):
    # Greedy: keep adding words to the current part; a word that does not fit (with its joining space) starts a new part.
    parts = 1
    length = len(words[0])
    for w in words[1:]:
        if length + 1 + len(w) <= LIMIT:
            length += 1 + len(w)
        else:
            length = len(w)
            parts += 1  # viz: new
    return parts


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(1, t + 1):
        words = lines[k].split()
        answer = count_parts(words)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
