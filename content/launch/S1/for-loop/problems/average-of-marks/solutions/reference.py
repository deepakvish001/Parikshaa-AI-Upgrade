import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    total = 0                            # viz: start
    for i in range(1, n + 1):
        total += int(data[i])            # viz: add
    avg = total / n                      # viz: average
    print(f"{avg:.2f}")                  # viz: print


main()
