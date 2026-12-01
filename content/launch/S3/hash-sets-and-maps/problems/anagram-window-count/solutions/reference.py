import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    s, p = data[0], data[1]
    n, m = len(s), len(p)
    need = [0] * 26   # how many of each letter the word p has
    for c in p:
        need[c - 97] += 1
    have = [0] * 26   # how many of each letter the current window has
    match = sum(1 for x in need if x == 0)   # letters whose count is already right
    count = 0
    first = -1
    for r in range(n):
        c = s[r] - 97
        if have[c] == need[c]:
            match -= 1
        have[c] += 1
        if have[c] == need[c]:
            match += 1   # viz: add
        if r >= m:
            d = s[r - m] - 97   # the letter that leaves the window
            if have[d] == need[d]:
                match -= 1
            have[d] -= 1
            if have[d] == need[d]:
                match += 1   # viz: drop
        if r >= m - 1 and match == 26:
            count += 1   # viz: hit
            if first == -1:
                first = r - m + 2
    out.append(f"{count} {first}")
    sys.stdout.write(out[0] + "\n")


main()
