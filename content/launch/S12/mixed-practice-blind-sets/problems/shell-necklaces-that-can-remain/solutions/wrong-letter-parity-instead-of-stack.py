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
    masks = {0: 0}
    mask = 0
    for i, c in enumerate(s):
        mask ^= 1 << (ord(c) - 97)
        state[i + 1] = masks.setdefault(mask, len(masks))
    parent = [0] * len(masks)
    total = [0] * len(parent)
    stored = {}
    final = state[-1]
    ways = 0
    for i in range(len(s), -1, -1):
        node = state[i]
        ways = (total[node] + (node == final)) % MOD  # viz: here
        if i:
            key = (state[i - 1], s[i - 1])
            total[key[0]] += ways - stored.get(key, 0)
            stored[key] = ways
    return ways


def main():
    s = sys.stdin.readline().strip()
    print(count_necklaces(s))


main()
