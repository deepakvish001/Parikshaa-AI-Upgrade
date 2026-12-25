import sys


def coupling_times(pos, speed):
    # Return a list with the coupling time of every wagon, -1 if never.
    n = len(pos)
    ans = [-1] * n
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and speed[i] <= speed[stack[-1]]:
            stack.pop()
        if stack:
            j = stack[-1]
            if ans[j] >= 0 and (pos[j] - pos[i]) / (speed[i] - speed[j]) >= ans[j]:
                stack.pop()
        if stack:
            j = stack[-1]
            ans[i] = (pos[j] - pos[i]) / (speed[i] - speed[j])
        stack.append(i)  # viz: push
    return ans


def main():
    data = sys.stdin.read().split()
    pos = [int(x) for x in data[1::2]]
    speed = [int(x) for x in data[2::2]]
    times = coupling_times(pos, speed)
    print(" ".join("-1" if t < 0 else "%.6f" % t for t in times))


main()
