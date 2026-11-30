import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    for j in range(1, i + 1):
        print(chr(ord("a") + j - 1), end="")   # starts from 'a': small letters instead of capitals
    print()
