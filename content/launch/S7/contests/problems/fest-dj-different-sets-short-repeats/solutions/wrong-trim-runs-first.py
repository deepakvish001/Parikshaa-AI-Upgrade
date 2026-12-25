import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    s = []
    for ch in data[2]:
        if len(s) < k or any(x != ch for x in s[-k:]):
            s.append(ch)
    mod = 1000000007
    group = [0] * 26
    total = 0
    for ch in s:
        c = ord(ch) - 97
        new = (1 + total) % mod
        total = (total + new - group[c]) % mod
        group[c] = new
    print(total)


main()
