import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    pos = 1
    for tc in range(1, t + 1):
        a = int(data[pos])
        b = int(data[pos + 1])               # viz: read-ab
        pos += 2
        count = 0                            # viz: reset
        for x in range(a, b + 1):
            if x < 2:
                continue                     # 1 is not prime
            is_prime = True
            d = 2
            while d * d <= x:
                if x % d == 0:
                    is_prime = False
                    break                    # leaves only the inner loop
                d += 1
            if is_prime:
                count += 1                   # viz: found
        print(count)                         # viz: print


main()
