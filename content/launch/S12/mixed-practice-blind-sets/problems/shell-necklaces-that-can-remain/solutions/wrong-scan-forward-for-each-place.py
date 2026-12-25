import sys


MOD = 1000000007


def count_necklaces(s):
    # Return the number of different strings that can be left, modulo 10^9 + 7.
    state = [0]
    parent = [0]
    letter = [None]
    child = {}
    at = 0
    for c in s:
        if letter[at] == c:
            at = parent[at]
        else:
            key = (at, c)
            if key not in child:
                child[key] = len(parent)
                parent.append(at)
                letter.append(c)
            at = child[key]
        state.append(at)
    n = len(s)
    final = state[-1]
    best = [0] * (n + 1)
    for i in range(n, -1, -1):
        node = state[i]
        ways = int(node == final)
        used = set()
        for j in range(i, n):
            if state[j] == node and s[j] not in used:
                used.add(s[j])
                ways += best[j + 1]
        best[i] = ways % MOD
    ways = best[0]
    return ways


def main():
    s = sys.stdin.readline().strip()
    print(count_necklaces(s))


main()
