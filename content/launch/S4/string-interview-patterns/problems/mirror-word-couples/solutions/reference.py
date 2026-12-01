import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    # 1 word per line; a blank line is the empty word (so read lines, not tokens)
    words = [(lines[i] if i < len(lines) else "").strip("\r") for i in range(1, n + 1)]
    count = {}
    for w in words:
        count[w] = count.get(w, 0) + 1
    total = 0
    for i in range(n):
        w = words[i]
        L = len(w)
        back = w[::-1]
        # w on the LEFT: w = x + rest with rest a mirror word; the partner on the right is reverse(x)
        for k in range(L + 1):
            rest = w[k:]
            if rest == rest[::-1]:
                partner = back[L - k:]
                if partner in count:
                    total += count[partner]   # viz: right
        # w on the RIGHT, partner strictly shorter: w = head + y with head a mirror word (not empty);
        # the partner on the left is reverse(y)
        for m in range(1, L + 1):
            head = w[:m]
            if head == head[::-1]:
                partner = back[:L - m]
                if partner in count:
                    total += count[partner]   # viz: left
        if w == back:
            total -= 1   # viz: self
    print(total)


main()
