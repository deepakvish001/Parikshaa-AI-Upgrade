import sys


def letters_to_add(t, p, k):
    # Return the fewest letters to append to t so that p appears at least k times.
    m = len(p)
    pi = [0] * m
    for i in range(1, m):
        j = pi[i - 1]
        while j and p[i] != p[j]:
            j = pi[j - 1]
        pi[i] = j + (p[i] == p[j])
    matched = seen = 0
    for letter in t:
        while matched and letter != p[matched]:
            matched = pi[matched - 1]
        if letter == p[matched]:
            matched += 1
        if matched == m:  # viz: read
            seen += 1
            matched = pi[m - 1]
    if seen >= k:
        return 0
    total = m - matched
    for _ in range(k - seen - 1):
        total += m - pi[m - 1]
    return total


def main():
    data = sys.stdin.read().split()
    k, t, p = int(data[0]), data[1], data[2]
    print(letters_to_add(t, p, k))


main()
