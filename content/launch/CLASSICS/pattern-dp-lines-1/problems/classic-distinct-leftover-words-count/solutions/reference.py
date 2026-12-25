import sys


MOD = 998244353


def count_leftovers(s):
    # Return the number of different non-empty subsequences of s, modulo MOD.
    ends = {}
    total = 0
    for ch in s:
        fresh = (total + 1) % MOD
        old = ends.get(ch, 0)
        total = (total + fresh - old) % MOD
        ends[ch] = fresh  # viz: card
    return total


def main():
    s = sys.stdin.read().strip()
    print(count_leftovers(s))


main()
