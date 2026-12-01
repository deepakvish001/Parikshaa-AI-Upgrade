import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    words = [t.decode() for t in data[1:1 + n]]
    groups = {}   # signature -> how many words have it
    for i in range(n):
        w = words[i]
        # shift every letter back by the first letter, so the word starts with 'a'
        key = "".join(chr(97 + (ord(c) - ord(w[0])) % 26) for c in w)
        groups[key] = groups.get(key, 0) + 1   # viz: word
    print(len(groups), max(groups.values()))


main()
