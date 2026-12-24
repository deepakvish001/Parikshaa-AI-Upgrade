import sys


def joint_ends(walking, repair):
    # Return (first, last): first[v-1] and last[v-1] belong to joint v.
    n = len(walking)
    left = [0] * (n + 1)
    right = [0] * (n + 1)
    stack = [repair[-1]]
    done = n - 1
    for i in range(n - 2, -1, -1):
        joint = repair[i]
        last = 0
        while stack and stack[-1] == walking[done]:
            last = stack.pop()
            done -= 1
        if last:
            left[last] = joint
        else:
            right[stack[-1]] = joint
        stack.append(joint)
    low = [0] * (n + 1)
    high = [0] * (n + 1)
    for v in repair:
        at = v
        while left[at]:
            at = left[at]
        low[v] = at
        high[v] = high[right[v]] if right[v] else v  # viz: ends
    return low[1:], high[1:]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    low, high = joint_ends(data[1 : n + 1], data[n + 1 :])
    for a, b in zip(low, high):
        print(a, b)


main()
