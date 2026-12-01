import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    k = int(data[1])
    out = []                             # viz: start
    for m in range(k, n + 1, k):         # k, 2k, 3k, ... while m <= n
        out.append(str(m))               # viz: add
    print(" ".join(out))                 # viz: done


main()
