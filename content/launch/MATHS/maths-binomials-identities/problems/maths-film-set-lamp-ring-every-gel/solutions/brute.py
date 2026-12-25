import sys


def main():
    import itertools
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        seen = set()
        if k <= n:
            for word in itertools.product(range(k), repeat=n):
                if len(set(word)) < k:
                    continue
                back = word[::-1]
                seen.add(min(min(word[s:] + word[:s], back[s:] + back[:s]) for s in range(n)))
        print(len(seen) % 1000000007)


main()
