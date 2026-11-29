import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    # count[v] = how many of the entries BEFORE the current one equal v.
    # Entry j pairs with every earlier i where a_i = k - a_j, so it adds count[k - a_j].
    # Looking up before storing means j never pairs with itself, and each pair i < j is
    # counted once: at j, the later of the 2.
    count = {}
    pairs = 0
    for j in range(n):
        x = int(data[2 + j])
        need = k - x
        found = count.get(need, 0)
        pairs += found                                            # viz: look
        c = count.get(x, 0) + 1
        count[x] = c                                              # viz: store
    out.append(str(pairs))
    sys.stdout.write("\n".join(out) + "\n")


main()
