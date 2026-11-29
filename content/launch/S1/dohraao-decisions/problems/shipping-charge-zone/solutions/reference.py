import sys


def main():
    data = sys.stdin.read().split()
    z, g = data[0], int(data[1])     # viz: read
    valid = True
    base = 0
    if z == "A":                     # viz: zone
        base = 40
    elif z == "B":
        base = 60
    elif z == "C":
        base = 90
    else:
        valid = False
    if not valid:
        print("INVALID")
        return
    over = g - 500
    steps = 0
    if over > 0:
        steps = (over + 499) // 500  # viz: steps
    ans = base + 10 * steps          # viz: total
    print(ans)                       # viz: print


main()
