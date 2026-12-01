import sys


def is_integer(tok):
    # One optional sign, then at least 1 digit, and nothing else.
    start = 1 if tok[0] in "+-" else 0
    if start == len(tok):
        return False
    for ch in tok[start:]:
        if ch < "0" or ch > "9":
            return False
    return True


def main():
    # The whole input is 1 line; tokens are the runs of non-space characters.
    tokens = sys.stdin.read().split()
    count = 0
    total = 0
    skipped = 0
    for i, tok in enumerate(tokens):
        if is_integer(tok):
            count += 1
            total += int(tok)  # viz: number
        else:
            skipped += 1  # viz: word
    sys.stdout.write(f"{count} {total}\n")


main()
