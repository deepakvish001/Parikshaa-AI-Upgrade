import sys


def main():
    s = sys.stdin.read().strip()
    n = len(s)
    total = 0
    for length in range(1, n + 1):
        first, beat = {}, {}
        for i in range(n - length + 1):
            w = s[i:i + length]
            if w in first:
                beat[w] = math.gcd(beat.get(w, 0), i - first[w])
            else:
                first[w] = i
        total += sum(beat.values())
    print(total)


import math
main()
