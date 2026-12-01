import sys


def main():
    data = sys.stdin.read().split()
    h = int(data[0])
    u = int(data[1])
    d = int(data[2])                        # viz: read
    if u >= h:
        days = 1                            # out on day 1, before any night
    else:
        rest = h - u                        # viz: rest
        step = u - d                        # viz: step
        more = (rest + step - 1) // step    # viz: more
        days = 1 + more                     # viz: days
    print(days)                             # viz: show


main()
