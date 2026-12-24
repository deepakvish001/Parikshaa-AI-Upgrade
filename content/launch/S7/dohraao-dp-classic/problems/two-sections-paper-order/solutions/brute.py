import sys


def main():
    a, b = sys.stdin.read().split()
    def all_left(s):
        out = {""}
        for c in s:
            out |= {t + c for t in out}
        return out
    common = all_left(a) & all_left(b)
    print(len(a) + len(b) - 2 * max(len(t) for t in common))


main()
