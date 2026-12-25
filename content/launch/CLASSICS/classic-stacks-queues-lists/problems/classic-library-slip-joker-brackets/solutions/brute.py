import sys


def fine(text):
    depth = 0
    for ch in text:
        depth += 1 if ch == "(" else -1
        if depth < 0:
            return False
    return depth == 0


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        stars = s.count("*")
        pieces = s.split("*")
        ok = False
        for choice in itertools.product(["(", ")", ""], repeat=stars):
            text = pieces[0]
            for c, piece in zip(choice, pieces[1:]):
                text += c + piece
            if fine(text):
                ok = True
                break
        print("YES" if ok else "NO")


import itertools
main()
