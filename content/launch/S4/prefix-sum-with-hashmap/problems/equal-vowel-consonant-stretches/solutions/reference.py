import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[1]
    # bal = vowels minus consonants in s[0..i]. A chunk s[l..r] is smooth exactly when the
    # balance after r equals the balance before l, so we count earlier equal balances.
    # count[b] = how many prefixes so far have balance b; the empty prefix has balance 0.
    count = {0: 1}
    bal = 0
    total = 0
    for i in range(n):
        ch = s[i]
        if ch in "aeiou":
            bal += 1
        else:
            bal -= 1
        c = count.get(bal, 0)
        if c > 0:
            # each earlier prefix with the same balance starts 1 smooth chunk ending at i
            total += c  # viz: match
        # store this prefix only after counting, so the empty chunk is never counted
        count[bal] = c + 1  # viz: store
    sys.stdout.write(f"{total}\n")


main()
