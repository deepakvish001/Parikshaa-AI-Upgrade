import sys


def main():
    data = sys.stdin.read().split()
    x1, y1, x2, y2 = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    px, py = int(data[4]), int(data[5])                       # viz: read
    in_x = x1 <= px and px <= x2                              # viz: in-x
    in_y = y1 <= py and py <= y2                              # viz: in-y
    if not (in_x and in_y):
        ans = "OUTSIDE"
    else:
        on_side = px == x1 or px == x2 or py == y1 or py == y2    # viz: side
        if on_side:
            ans = "BORDER"
        else:
            ans = "INSIDE"                                    # viz: pick
    print(ans)                                                # viz: print


main()
