import sys


def main():
    a, b = sys.stdin.read().split()
    i = j = 0
    tape = []
    while i < len(a) and j < len(b):
        letter = min(a[i], b[j])
        tape.append(letter)
        if a[i] == letter:
            i += 1
        if b[j] == letter:
            j += 1
    print("".join(tape) + a[i:] + b[j:])


main()
