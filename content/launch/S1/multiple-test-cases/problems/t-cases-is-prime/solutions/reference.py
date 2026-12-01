import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                          # viz: read-t
    for i in range(1, t + 1):
        n = int(data[i])                      # viz: read-n
        prime = n >= 2                        # 1 is not prime
        d = 2
        while d * d <= n:
            if n % d == 0:
                prime = False                 # viz: divisor
                break
            d += 1
        print("YES" if prime else "NO")       # viz: answer


main()
