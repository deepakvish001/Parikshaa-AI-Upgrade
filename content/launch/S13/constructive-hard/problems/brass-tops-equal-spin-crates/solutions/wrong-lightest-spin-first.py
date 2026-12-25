import sys


def equal_crates(k, a, d):
    # Return k lists with 2k weights each.
    crates = [[] for _ in range(k)]
    spin = [0] * k
    for i in range(2 * k * k - 1, -1, -1):
        free = [c for c in range(k) if len(crates[c]) < 2 * k]
        crate = min(free, key=lambda c: spin[c])
        crates[crate].append(a + d * i)
        spin[crate] += (a + d * i) ** 2
    return crates


def main():
    k, a, d = map(int, sys.stdin.read().split())
    print("\n".join(" ".join(map(str, crate)) for crate in equal_crates(k, a, d)))


main()
