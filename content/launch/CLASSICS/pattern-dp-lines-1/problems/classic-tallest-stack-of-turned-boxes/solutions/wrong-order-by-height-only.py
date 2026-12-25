import sys


def tallest_stack(boxes):
    # boxes is a list of [a, b, c]. Return the greatest height.
    order = sorted((sorted(box) for box in boxes), key=lambda box: box[2], reverse=True)
    best = [0] * len(order)
    for i, box in enumerate(order):
        x, y, z = box
        top = 0
        for j in range(i):
            low = order[j]
            if low[0] >= x and low[1] >= y and low[2] >= z and best[j] > top:
                top = best[j]
        best[i] = top + z  # viz: place
    return max(best)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    boxes = [data[1 + 3 * i: 4 + 3 * i] for i in range(data[0])]
    print(tallest_stack(boxes))


main()
