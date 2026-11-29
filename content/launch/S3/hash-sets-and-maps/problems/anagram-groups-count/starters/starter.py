import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n words.
    # Return the 1 line "groups largest". Which key do 2 anagrams share?
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
