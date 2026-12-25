import sys


def note_changes(s):
    changes = 1
    for i in range(1, len(s)):
        if s[i] != s[i - 1]:  # viz: beat
            changes += 1
    return changes


def main():
    s = sys.stdin.read().split()[0]
    print(note_changes(s))


main()
