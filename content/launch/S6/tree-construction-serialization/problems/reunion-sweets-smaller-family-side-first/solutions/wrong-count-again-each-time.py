import sys


def sweet_queue(n, left, right):
    # Return the person numbers in queue order.
    top_down = [1]
    for p in top_down:
        if left[p]:
            top_down.append(left[p])
        if right[p]:
            top_down.append(right[p])
    size = [0] * (n + 1)
    for p in reversed(top_down):
        size[p] = 1 + size[left[p]] + size[right[p]]
    order = []
    stack = [1]
    while stack:
        p = stack.pop()
        order.append(p)  # viz: give
        first, second = left[p], right[p]
        for child in (first, second):
            if child:
                people = [child]
                for q in people:
                    if left[q]:
                        people.append(left[q])
                    if right[q]:
                        people.append(right[q])
                size[child] = len(people)
        if size[second] < size[first] or not first:
            first, second = second, first
        if second:
            stack.append(second)
        if first:
            stack.append(first)
    return order


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    left = [0] + data[1::2]
    right = [0] + data[2::2]
    print(*sweet_queue(n, left, right))


main()
