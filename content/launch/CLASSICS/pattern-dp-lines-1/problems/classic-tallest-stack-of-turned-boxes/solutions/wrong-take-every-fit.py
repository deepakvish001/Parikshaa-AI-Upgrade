import sys


def tallest_stack(boxes):
    # boxes is a list of [a, b, c]. Return the greatest height.
    order = sorted((sorted(box) for box in boxes), reverse=True)
    total, last = 0, None
    for box in order:
        if last is None or (box[0] <= last[0] and box[1] <= last[1] and box[2] <= last[2]):
            total += box[2]
            last = box
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    boxes = [data[1 + 3 * i: 4 + 3 * i] for i in range(data[0])]
    print(tallest_stack(boxes))


main()
