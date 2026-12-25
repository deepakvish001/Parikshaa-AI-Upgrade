import sys


def count_pieces(s):
    # Return the number of different non-empty pieces of s.
    return len({"".join(sorted(s[i:j])) for i in range(len(s)) for j in range(i + 1, len(s) + 1)})
    root = {}
    total = 0
    for start in range(len(s)):
        node = root
        for end in range(start, len(s)):
            ch = s[end]
            if ch not in node:
                node[ch] = {}
                total += 1  # viz: node
            node = node[ch]
    return total


def main():
    s = sys.stdin.read().strip()
    print(count_pieces(s))


main()
