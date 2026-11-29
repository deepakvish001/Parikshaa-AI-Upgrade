import sys

out = []


def main():
    data = sys.stdin.read().split()
    alphabet = data[0]
    n = int(data[1])
    # rank of a letter = its place in the new alphabet. Map each letter to the normal letter with the
    # same rank, once per word; then the normal string order (prefix first) is the new order.
    table = str.maketrans(alphabet, "abcdefghijklmnopqrstuvwxyz")
    rows = []
    for i in range(n):
        word = data[2 + i]
        key = word.translate(table)
        rows.append((key, word))   # viz: read
    rows.sort()   # viz: sort
    for key, word in rows:
        out.append(word)   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
