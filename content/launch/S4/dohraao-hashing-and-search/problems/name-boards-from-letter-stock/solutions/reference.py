import sys


def main():
    data = sys.stdin.buffer.read().split()
    name = data[0]
    have = [int(x) for x in data[1:27]]   # have[c]: pieces of letter c in the stock
    w = int(data[27])                     # blank pieces, each can become any letter
    L = len(name)
    need = [name.count(bytes([97 + c])) for c in range(26)]   # need[c]: letter c on 1 board
    # x boards are possible when the letters they lack, added up, are at most w.
    # Every board uses L pieces, so x is at most (all pieces) // L.
    lo, hi, ans = 0, (sum(have) + w) // L, 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        short = 0
        for c in range(26):
            if need[c] * mid > have[c]:
                short += need[c] * mid - have[c]
        if short <= w:
            ans = mid
            lo = mid + 1   # viz: fits
        else:
            hi = mid - 1   # viz: short
    sys.stdout.write(f"{ans}\n")


main()
