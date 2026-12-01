import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    flips = [1 << b for b in range(26)]
    # mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
    # seen[mask]: how many prefixes so far had this mask; the empty prefix has mask 0.
    seen = {0: 1}
    get = seen.get
    mask = 0
    total = 0
    for i in range(n):
        mask ^= 1 << (ord(s[i]) - 97)
        same = get(mask, 0)   # earlier equal masks: stretches with every letter even
        one_odd = 0
        for f in flips:
            one_odd += get(mask ^ f, 0)   # masks 1 bit away: stretches with exactly 1 odd letter
        total += same + one_odd   # viz: add
        seen[mask] = same + 1
    print(total)


main()
