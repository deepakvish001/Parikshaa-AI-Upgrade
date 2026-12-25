import sys


limit = secret = style = 0
lied = False
state = []  # for each number: 0 fits without a false no, 1 needs one false no, 2 is out
asked = []


def ask(numbers):
    # Is Nani's number on this list?
    global lied
    if len(asked) == limit:
        print("Too many questions")
        sys.exit(0)
    asked.append(list(numbers))
    read = set(numbers)
    if secret > 0:
        yes = secret in read
        if yes and style > 0 and len(asked) >= style and not lied:
            yes, lied = False, True
    else:
        # she keeps the side that looks harder for you
        weight = style if style > 0 else limit - len(asked) + 1
        balance = 0
        for v in range(1, len(state)):
            if state[v] == 0:
                balance += weight - 1 if v in read else -weight
            elif state[v] == 1:
                balance += 1 if v in read else -1
        yes = balance > 0
    for v in range(1, len(state)):
        if yes and v not in read:
            state[v] = 2
        if not yes and v in read:
            state[v] = min(2, state[v] + 1)
    return yes


def find_number(n, q):
    # Return the number. Call ask(numbers) at most q times; it returns True or False.
    room = [[-1] * (n + 1) for _ in range(q + 1)]
    pick = [[0] * (n + 1) for _ in range(q + 1)]
    room[0][0], room[0][1] = 1, 0
    for r in range(1, q + 1):
        before = room[r - 1]
        for a in range(n + 1):
            for x in range(a + 1):
                if before[x] < 0:
                    break
                if before[a - x] >= x and before[x] + before[a - x] - x > room[r][a]:
                    room[r][a] = before[x] + before[a - x] - x
                    pick[r][a] = x
            if room[r][a] < 0:
                break
    fresh, used = list(range(1, n + 1)), []
    left = q
    while len(fresh) + len(used) > 1:
        a, b = len(fresh), len(used)
        options = []
        for x in range(a + 1):
            y = min(b, max(0, ((a - 2 * x) * left + x + b) // 2))
            options.append((max(x * left + y, (a - x) * left + x + b - y), abs(a - 2 * x), x, y))
        x, y = min(options)[2:]
        left -= 1
        yes = ask(fresh[:x] + used[:y])  # viz: ask
        if yes:
            fresh, used = fresh[:x], used[:y]
        else:
            fresh, used = fresh[x:], used[y:] + fresh[:x]
    return (fresh + used)[0]


def main():
    global limit, secret, style
    n, limit, secret, style = [int(v) for v in sys.stdin.read().split()]
    state.extend([2] + [0] * n)
    answer = find_number(n, limit)
    print(answer)
    print(len(asked))
    for numbers in asked:
        print(len(numbers), *numbers)


main()
