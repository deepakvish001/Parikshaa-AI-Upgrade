import sys


def can_split(text, words):
    # Return True if text can be cut into words of the list.
    known = set(words)
    ok = [False] * (len(text) + 1)
    ok[0] = True
    for end in range(1, len(text) + 1):
        for size in range(1, min(end, 20) + 1):
            if ok[end - size] and text[end - size:end] in known:
                ok[end] = True  # viz: cut
                break
    return ok[len(text)]


def main():
    data = sys.stdin.read().split()
    print("yes" if can_split(data[0], data[2:]) else "no")


main()
