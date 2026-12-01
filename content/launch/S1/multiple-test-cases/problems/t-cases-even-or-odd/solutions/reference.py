import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    out = sys.stdout
    for tc in range(1, t + 1):
        n = int(data[tc])                    # viz: read-n
        if n % 2 == 0:
            ans = "EVEN"
        else:
            ans = "ODD"                      # viz: decide
        out.write(ans + "\n")                # viz: print


main()
