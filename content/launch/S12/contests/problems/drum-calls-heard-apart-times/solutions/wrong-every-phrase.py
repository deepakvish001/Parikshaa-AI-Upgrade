import sys


def main():
    data = sys.stdin.read().split()
    k, s = int(data[0]), data[1]
    n = len(s)
    total = 0
    for length in range(1, n + 1):
        places = {}
        for start in range(n - length + 1):
            word = s[start:start + length]
            found = places.setdefault(word, [0, 0])
            if start >= found[1]:
                found[0] += 1
                found[1] = start + length
        total += sum(1 for count, _ in places.values() if count >= k)
    print(total)


main()
