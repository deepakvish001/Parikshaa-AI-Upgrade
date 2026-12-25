import sys


def biggest_poster(height, spare):
    # height[i] is the height of plank i. Return the largest area.
    n = len(height)
    low = height.index(min(height))
    if spare > height[low]:
        height = height[:low] + [spare] + height[low + 1:]
    stack, best = [], 0
    for i, x in enumerate(height + [0]):
        while stack and height[stack[-1]] >= x:
            top = stack.pop()
            best = max(best, height[top] * (i - (stack[-1] if stack else -1) - 1))
        stack.append(i)
    return best

    def shorter(h):
        first, second = [n] * n, [n] * n
        one, two = [], []
        for i, x in enumerate(h):
            while two and h[two[-1]] > x:
                second[two.pop()] = i
            moved = []
            while one and h[one[-1]] > x:
                j = one.pop()
                first[j] = i
                moved.append(j)
            two.extend(reversed(moved))
            one.append(i)
        return first, second

    right1, right2 = shorter(height)
    back1, back2 = shorter(height[::-1])
    best = 0
    last, before = -1, -1
    for i, x in enumerate(height):
        if x < spare:
            before, last = last, i
        best = max(best, spare * (i - before))
    for i, x in enumerate(height):
        left1, left2 = n - 1 - back1[n - 1 - i], n - 1 - back2[n - 1 - i]
        width = right1[i] - max(left1, -1) - 1
        if x <= spare:
            width = max(right2[i] - max(left1, -1) - 1, right1[i] - max(left2, -1) - 1)
        best = max(best, x * width)  # viz: plank
    return best


def main():
    data = sys.stdin.read().split()
    spare = int(data[1])
    height = [int(x) for x in data[2:]]
    print(biggest_poster(height, spare))


main()
