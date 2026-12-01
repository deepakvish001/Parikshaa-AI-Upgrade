import sys
import threading

# Slow: the definition, written as a recursion on substrings. For each box it scans forward
# to find the matching close. Correct, but on a deep nest every level scans the whole rest
# of the string again: about n * n / 4 steps for n = 400000.
MOD = 1_000_000_007


def value(s, lo, hi):
    total = 0
    i = lo
    while i < hi:
        depth, j = 0, i
        while True:
            depth += 1 if s[j] == "(" else -1
            if depth == 0:
                break
            j += 1
        total = (total + (1 if j == i + 1 else 2 * value(s, i + 1, j))) % MOD
        i = j + 1
    return total


def main():
    s = sys.stdin.read().split()[0]
    print(value(s, 0, len(s)))


sys.setrecursionlimit(1 << 20)
threading.stack_size(1 << 27)
t = threading.Thread(target=main)
t.start()
t.join()
