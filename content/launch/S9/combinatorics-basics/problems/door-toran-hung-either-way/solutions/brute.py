import sys


def main():
    data = sys.stdin.read().split()
    k, s = int(data[1]), data[2]
    letters = "abcdefghijklmnopqrstuvwxyz"[:k]
    found = set()
    for word in itertools.product(*[letters if c == "?" else c for c in s]):
        word = "".join(word)
        found.add(min(word, word[::-1]))
    print(len(found) % 1000000007)


import itertools

main()
