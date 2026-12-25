import sys


def read_card(rule):
    # Return the single character that the rule gives.
    stack = []
    for i in range(len(rule) - 1, -1, -1):
        ch = rule[i]
        if stack and stack[-1] == "?":
            stack.pop()
            yes = stack.pop()
            stack.pop()
            no = stack.pop()
            stack.append(yes if ch == "T" else no)  # viz: pick
        else:
            stack.append(ch)  # viz: push
    return stack[-1]


def main():
    rule = sys.stdin.read().strip()
    print(read_card(rule))


main()
