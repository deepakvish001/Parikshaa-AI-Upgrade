import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])                # viz: read
    valid = a + b > c and a + c > b and b + c > a                      # viz: valid
    if not valid:
        ans = "INVALID"
    elif a == b and b == c:
        ans = "EQUILATERAL"
    elif a == b or b == c or a == c:
        ans = "ISOSCELES"                                              # viz: rung
    else:
        ans = "SCALENE"
    print(ans)                                                         # viz: print


main()
