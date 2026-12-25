import sys


def clean_note(s):
    # Return (number of removed brackets, the text that is left, possibly empty).
    keep = [True] * len(s)
    waiting = []
    for i, ch in enumerate(s):
        if ch == "(":
            waiting.append(i)  # viz: open
        elif ch == ")":
            if waiting:
                waiting.pop()  # viz: pair
            else:
                keep[i] = False  # viz: drop
    extra = len(waiting)
    for i in range(len(s) - 1, -1, -1):
        if extra and s[i] == "(":
            keep[i] = False
            extra -= 1
    text = "".join(c for c, k in zip(s, keep) if k)
    return len(s) - len(text), text


def main():
    removed, text = clean_note(sys.stdin.read().strip())
    print(removed)
    print(text or "-")


main()
