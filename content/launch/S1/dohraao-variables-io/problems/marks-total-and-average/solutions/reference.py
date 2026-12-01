import sys


def main():
    data = sys.stdin.read().split()
    m1, m2, m3, m4, m5 = (int(x) for x in data[:5])   # viz: read
    total = m1 + m2 + m3 + m4 + m5                    # viz: total
    avg = total / 5                                   # viz: avg
    print(total)
    print(f"{avg:.2f}")                               # viz: print


main()
