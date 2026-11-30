import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    k = 0
    total = 0
    while total < n:
        k += 1
        total += k                           # viz: add
    if total == n:
        print("YES", k)                      # viz: yes
    else:
        print("NO")                          # viz: no


main()
