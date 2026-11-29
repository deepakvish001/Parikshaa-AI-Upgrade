import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = int(data[1])                         # viz: read
    found = False
    ra = 0
    rb = 0
    for a in range(1, n + 1):
        for b in range(a, n + 1):
            if a * b == t:
                found = True
                ra = a
                rb = b                       # viz: found
                break
        if found:
            break                            # viz: stop
    if found:
        print(ra, rb)                        # viz: print
    else:
        print("NONE")


main()
