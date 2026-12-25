import sys


def balanced_notes(s):
    # Return the sorted list of all different balanced notes with the fewest brackets deleted.
    n = len(s)
    drop_open = drop_close = 0
    for ch in s:
        if ch == "(":
            drop_open += 1
        elif ch == ")":
            if drop_open:
                drop_open -= 1
            else:
                drop_close += 1
    opens = [0] * (n + 1)
    closes = [0] * (n + 1)
    end = [n] * n
    for i in range(n - 1, -1, -1):
        opens[i] = opens[i + 1] + (s[i] == "(")
        closes[i] = closes[i + 1] + (s[i] == ")")
        end[i] = end[i + 1] if i + 1 < n and s[i + 1] == s[i] else i + 1
    found = {}

    def build(i, depth, more_open, more_close, text):
        if more_open > opens[i] or more_close > closes[i] or depth > closes[i] - more_close:
            return
        if i == n:
            found[text] = True
            return
        ch = s[i]
        if ch != "(" and ch != ")":
            build(i + 1, depth, more_open, more_close, text + ch)
            return
        j = end[i]
        size = j - i
        can = more_open if ch == "(" else more_close
        for gone in range(min(size, can) + 1):
            keep = size - gone  # viz: run
            if ch == "(":
                build(j, depth + keep, more_open - gone, more_close, text + ch * keep)
            elif keep <= depth:
                build(j, depth - keep, more_open, more_close - gone, text + ch * keep)

    build(0, 0, drop_open, drop_close, "")
    return sorted(found)


def main():
    s = sys.stdin.readline().strip()
    answer = balanced_notes(s)
    print(len(answer))
    print("\n".join(answer))


main()
