import sys


def main():
    data = sys.stdin.read().split()

    def build(chairs):
        if not chairs:
            yield []
            return
        for i in range(1, len(chairs), 2):
            for left in build(chairs[1:i]):
                for right in build(chairs[i + 1:]):
                    yield [(chairs[0], chairs[i])] + left + right

    for word in data[1:]:
        n = int(word)
        size = 2 * n
        seen = set()
        for way in build(list(range(size))):
            forms = []
            for s in range(size):
                forms.append(tuple(sorted(tuple(sorted(((a + s) % size, (b + s) % size))) for a, b in way)))
            seen.add(min(forms))
        print(len(seen) % 1000000007)


main()
