import sys


def smallest_loss(n, up, down, a, s, e):
    # a, s, e are 0-based lists. Return the smallest total loss.
    left = []
    right = []
    shift_left = shift_right = loss = 0
    push, pop, swap = heapq.heappush, heapq.heappop, heapq.heapreplace
    for i in range(n):
        if i:
            shift_left -= up
            shift_right += down
        x, need = a[i], e[i]  # viz: day
        push(left, (shift_left - x, need))
        while need:
            key, weight = left[0]
            point = shift_left - key
            move = min(weight, need)
            loss += move * (point - x)
            if move == weight:
                pop(left)
            else:
                swap(left, (key, weight - move))
            push(right, (point - shift_right, move))
            need -= move
        need = s[i]
        push(right, (x - shift_right, need))
        while need:
            key, weight = right[0]
            point = key + shift_right
            move = min(weight, need)
            loss += move * (x - point)
            if move == weight:
                pop(right)
            else:
                swap(right, (key, weight - move))
            push(left, (shift_left - point, move))
            need -= move
    return loss


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3::3]]
    s = [int(x) for x in data[4::3]]
    e = [int(x) for x in data[5::3]]
    print(smallest_loss(n, up, down, a, s, e))


import heapq
main()
