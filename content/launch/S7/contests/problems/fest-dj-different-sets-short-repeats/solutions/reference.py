import sys


MOD = 1000000007


def count_sets(s, k):
    # s is the practice list, k the most equal songs in a row. Return the count modulo MOD.
    ends = [[0] * k for _ in range(26)]
    group = [0] * 26
    total = 0
    for ch in s:
        c = ord(ch) - 97
        first = (1 + total - group[c]) % MOD
        row = ends[c]
        dropped = row.pop()
        row.insert(0, first)
        new = (group[c] + first - dropped) % MOD
        total = (total + new - group[c]) % MOD  # viz: song
        group[c] = new
    return total


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    s = data[2]
    print(count_sets(s, k))


main()
