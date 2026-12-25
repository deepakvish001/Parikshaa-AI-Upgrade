import sys


def main():
    a, b = sys.stdin.read().split()
    def all_left(s):
        out = {""}
        for c in s:
            out |= {t + c for t in out}
        return out
    def turns(t):
        return all(t[i].isupper() != t[i + 1].isupper() for i in range(len(t) - 1))
    print(max(len(t) for t in all_left(a) & all_left(b) if turns(t)))


main()
