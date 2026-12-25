import sys


def crate_pairs(k, w, s):
    # Return the number of pairs i < j with s[i] != s[j] and w[i] + w[j] a multiple of k.
    everyone = {}
    own = {}
    total = 0
    for weight, sender in zip(w, s):
        r = weight % k
        need = (k - r) % k
        total += everyone.get(need, 0) - own.get((sender, need), 0)  # viz: match
        everyone[r] = everyone.get(r, 0) + 1
        own[(sender, r)] = own.get((sender, r), 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(crate_pairs(k, data[2:2 + n], data[2 + n:]))


main()
