import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    # first[v] = the first (smallest) 1-based position where weight v was seen.
    first = {}
    ans = "-1"
    for j in range(1, n + 1):
        x = w[j - 1]
        need = t - x  # viz: look
        # Look before storing x, so a tiffin never pairs with itself.
        if need in first:
            ans = f"{first[need]} {j}"  # viz: found
            break
        # Keep only the first position of each weight: a later copy never replaces it.
        if x not in first:
            first[x] = j  # viz: store
    sys.stdout.write(ans + "\n")


main()
