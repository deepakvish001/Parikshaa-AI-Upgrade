import sys

out = []


def rank_key(pair):
    # pair is (name, score). Higher score first, so sort by -score; then name A to Z.
    name, score = pair
    return (-score, name)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pairs = []
    for i in range(n):
        name, score = data[1 + 2 * i].decode(), int(data[2 + 2 * i])
        pairs.append((name, score))                 # viz: read
    pairs.sort(key=rank_key)                        # viz: sorted
    for name, score in pairs:
        out.append(name + " " + str(score))         # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
