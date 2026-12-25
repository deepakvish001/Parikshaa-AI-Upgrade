import sys


def main():
    data = sys.stdin.read().split()
    made = {""}
    for t in data[1:]:
        pieces = {t[a:b] for a in range(len(t)) for b in range(a + 1, len(t) + 1)}
        made |= {w + p for w in made for p in pieces}
    print((len(made) - 1) % 1000000007)


main()
