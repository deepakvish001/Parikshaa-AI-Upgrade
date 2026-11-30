import sys


def main():
    tokens = iter(sys.stdin.read().split())
    total = 0
    count = 0
    x = int(next(tokens))                     # viz: first
    lo = x
    hi = x
    while x != 1000001:
        total += x
        count += 1
        if x < lo: lo = x
        if x > hi: hi = x                     # viz: update
        x = int(next(tokens))                 # viz: next
    avg = total / count
    print(f"{lo} {hi} {avg:.2f}")             # viz: print


main()
