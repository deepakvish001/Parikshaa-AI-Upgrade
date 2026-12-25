import sys


def count_pieces(s):
    # Return the number of different non-empty pieces of s.
    seen = []
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            if s[i:j] not in seen:
                seen.append(s[i:j])
    return len(seen)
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
