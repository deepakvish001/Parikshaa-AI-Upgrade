import sys


s = sys.stdin.read().split()[0]
def main():
    n = len(s)
    for size in range(n, 0, -1):
        block = s[:size]
        if 3 * size > n or s[n - size:] != block:
            continue
        for start in range(size, n - 2 * size + 1):
            if s[start:start + size] == block:
                print(size, start + 1)
                return
    print(0, 0)
main()
