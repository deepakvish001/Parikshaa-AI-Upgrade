import sys


def main():
    data = sys.stdin.read().split()
    p, w = int(data[0]), int(data[1])   # viz: read
    people_ok = p <= 8                  # viz: people
    weight_ok = w <= 680                # viz: weight
    if people_ok and weight_ok:         # viz: check
        ans = "OK"
    else:
        ans = "OVERLOAD"
    print(ans)                          # viz: print


main()
