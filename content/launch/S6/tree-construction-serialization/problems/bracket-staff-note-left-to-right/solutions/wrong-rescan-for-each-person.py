import sys


def note_order(note):
    # Return the badge numbers in roll call order.
    order = []
    stack = []
    i = 0
    size = len(note)
    while i < size:
        c = note[i]
        if c.isdigit():
            j = i
            while j < size and note[j].isdigit():
                j += 1
            stack.append([int(note[i:j]), 0])
            depth = 0
            for k in range(j, size):
                if note[k] == "(":
                    depth += 1
                elif note[k] == ")":
                    depth -= 1
                    if depth < 0:
                        break
            i = j
            continue
        if c == "(" and note[i + 1] == ")":
            order.append(stack[-1][0])
            stack[-1][1] = 1
            i += 2
            continue
        if c == ")":
            value, groups = stack.pop()
            if groups == 0:
                order.append(value)  # viz: leaf
            stack[-1][1] += 1
            if stack[-1][1] == 1:
                order.append(stack[-1][0])  # viz: call
        i += 1
    if stack[0][1] == 0:
        order.append(stack[0][0])
    return order


def main():
    note = sys.stdin.read().strip()
    print(*note_order(note))


main()
