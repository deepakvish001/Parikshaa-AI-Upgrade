import sys


MOD = 1000000007


def blank_codes(n):
    # n is the upper limit as a string. Return the count modulo MOD.
    size = len(n)
    screen = []
    before = []
    for ch in n:
        before.append((len(screen), int(screen[-1]) if screen else -1))
        if screen and screen[-1] == ch:
            screen.pop()
        else:
            screen.append(ch)
    total = 0 if screen else 1
    row = [1] + [0] * (size + 1)
    for r in range(size):
        i = size - 1 - r
        h, top = before[i]
        low = 1 if i == 0 else 0
        digit = int(n[i])
        less = digit - low
        total += less * row[h + 1]  # viz: branch
        if h and low <= top < digit:
            total += row[h - 1] - row[h + 1]
        if r % 2 == 1 and r + 1 < size:
            total += 10 * row[1]
        row = [10 * row[1] % MOD] + [(a + 9 * b) % MOD for a, b in zip(row, row[2:])] + [0]  # viz: grow
    return total % MOD


def main():
    print(blank_codes(sys.stdin.readline().strip()))


main()
