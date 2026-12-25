import sys


def match_rows(s, t):
    # Return the picked places (from 1) that turn s into t, or None if it cannot be done.
    def settle(word):
        row = [int(ch) for ch in word]
        picks = []
        first, count = 0, 0
        for p in range(len(row)):
            if row[p]:
                continue
            q = p
            top = first + count - 1 if count else -1
            while q - 2 > top:
                row[q - 2] ^= 1
                row[q] ^= 1
                picks.append(q)  # viz: shift
                q -= 2
            if count == 0:
                first, count = q, 1  # viz: keep
            elif q - top == 1:
                count += 1
            else:
                row[top] ^= 1
                row[q] ^= 1
                picks.append(q)  # viz: cancel
                count -= 1
        return (first if count else 0, count), picks

    form_s, picks_s = settle(s)
    form_t, picks_t = settle(t)
    if len(s) > 2 and s.count("0") % 2 != t.count("0") % 2 or len(s) <= 2 and s != t:
        return None
    return picks_s + picks_t[::-1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, t = data[at + 1], data[at + 2]
        at += 3
        picks = match_rows(s, t)
        print(-1 if picks is None else " ".join(map(str, [len(picks)] + picks)))


main()
