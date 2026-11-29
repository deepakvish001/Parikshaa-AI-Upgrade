import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                 # viz: read
    answer = n                       # viz: start
    d = 2
    while d * d <= n:
        if n % d == 0:               # viz: try
            answer = d               # viz: hit
            break
        d += 1
    print(answer)                    # viz: print


main()
