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
    # TODO: your code here
    return 0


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
