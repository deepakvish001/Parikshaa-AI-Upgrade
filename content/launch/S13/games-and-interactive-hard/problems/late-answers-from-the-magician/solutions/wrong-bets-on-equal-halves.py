import sys


limit = late = fixed = 0
low_end = high_end = 1
asked = []
levels = []


def ask(m):
    global low_end, high_end
    if len(asked) == limit:
        print("Too many questions")
        sys.exit(0)
    asked.append(m)
    k = len(asked)
    if k <= late:
        return -1
    old = asked[k - 1 - late]
    if fixed > 0:
        yes = fixed <= old
    elif old < low_end or old >= high_end:
        yes = old >= high_end
    else:
        a, b = trouble(low_end, old), trouble(old + 1, high_end)
        yes = a > b or a == b and old - low_end + 1 >= high_end - old
    if yes:
        high_end = min(high_end, old)
    else:
        low_end = max(low_end, old + 1)
    return 1 if yes else 0


def trouble(low, high):
    # about how many more questions you need if x is in low..high
    level = lost = 0
    while levels[level] < high - low + 1:
        level += 1
    while lost < late and not low <= asked[len(asked) - late + lost] < high:
        lost += 1
    return level + lost


def find_number(n, d, q):
    # Return x. Call ask(m) at most q times; it answers the question asked d calls earlier.
    low, high = 1, n
    while low < high:
        top, parts = low, []
        while True:
            m = (top + high) // 2 if top < high else n
            parts.append((top, m))
            top = m + 1 if top < high else top
            reply = ask(m)
            if len(parts) > d:
                start, end = parts[-1 - d]
                if reply == 1:
                    low, high = start, min(high, end)
                    break
                if end >= high - 1:
                    low = high
                    break
    if low >= high:
        return low
    f = [1] * (d + 1)
    while f[-1] < n:
        f.append(f[-1] + f[-1 - d])
    left = len(f) - 1
    low = 1
    while left > d:
        starts, top, calls = [], low, 0
        while calls < left:
            now = left - calls
            starts.append(top)
            m = n
            if now > d:
                m = min(n, top + f[now - d - 1] - 1)
                top += f[now - d - 1]
            reply = ask(m)
            calls += 1  # viz: ask
            if calls > d and reply == 1:
                top = starts[calls - 1 - d]
                break
        low = top
        left -= calls
    return low


def main():
    global limit, late, fixed, high_end
    n, late, limit, fixed = [int(v) for v in sys.stdin.read().split()]
    high_end = n
    levels.extend([1] * (late + 1))
    while levels[-1] < n:
        levels.append(levels[-1] + levels[-1 - late])
    answer = find_number(n, late, limit)
    print(answer)
    print(len(asked))
    print(*asked)


main()
