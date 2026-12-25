import sys


def equal_crates(k, a, d):
    # Return k lists with 2k weights each.
    crates = [[] for _ in range(k)]
    weight = a
    for half in range(2):
        for i in range(k):
            for j in range(k):
                place = j if half == 0 else k - 1 - j
                crate = (i + place) % k
                crates[crate].append(weight)  # viz: top
                weight += d
    return crates


def main():
    k, a, d = map(int, sys.stdin.read().split())
    print("\n".join(" ".join(map(str, crate)) for crate in equal_crates(k, a, d)))


main()
