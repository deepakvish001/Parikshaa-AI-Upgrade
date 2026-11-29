import sys


def main():
    data = sys.stdin.read().split()
    d = int(data[0])                # viz: read
    w = d // 7                      # viz: weeks
    left = d % 7                    # viz: days
    print(w, left)                  # viz: print


main()
