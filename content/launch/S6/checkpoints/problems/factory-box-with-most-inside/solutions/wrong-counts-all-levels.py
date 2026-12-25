import sys


def busiest_box(log):
    # Return (box_number, boxes_directly_inside).
    held = [0]
    stack = []
    for c in log:
        if c == "(":
            for b in stack[-50:]:
                held[b] += 1
            held.append(0)  # viz: open
            stack.append(len(held) - 1)
        else:
            stack.pop()
    best = 1
    for box in range(2, len(held)):
        if held[box] > held[best]:
            best = box
    return best, held[best]


def main():
    print(*busiest_box(sys.stdin.read().split()[0]))


main()
