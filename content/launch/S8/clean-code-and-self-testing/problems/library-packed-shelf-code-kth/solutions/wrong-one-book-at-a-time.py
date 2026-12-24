import sys


def kth_book(code, k):
    # Return the k-th letter of the expanded code, or "-".
    parts, size, repeat = [[]], [0], [1]
    stack, number = [0], 0
    for ch in code:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            parts.append([])
            size.append(0)
            repeat.append(number)
            stack.append(len(parts) - 1)
            number = 0
        elif ch == ")":
            done = stack.pop()
            parts[stack[-1]].append(done)
            size[stack[-1]] += repeat[done] * size[done]  # viz: close
        else:
            parts[stack[-1]].append(ch)
            size[stack[-1]] += 1
    if k > size[0]:
        return "-"
    seen = 0
    work = [(0, 0, 1)]
    while work:
        group, at, copies = work.pop()
        if at == len(parts[group]):
            if copies > 1:
                work.append((group, 0, copies - 1))
            continue
        work.append((group, at + 1, copies))
        part = parts[group][at]
        if isinstance(part, str):
            seen += 1
            if seen == k:
                return part
        else:
            work.append((part, 0, repeat[part]))
    left, group, at = 0, 0, 0
    while True:
        part = parts[group][at]
        length = 1 if isinstance(part, str) else repeat[part] * size[part]
        if left >= length:
            left -= length  # viz: skip
            at += 1
        elif isinstance(part, str):
            return part
        else:
            before, left = left, left % size[part]  # viz: enter
            group, at = part, 0


def main():
    code, k = sys.stdin.read().split()
    print(kth_book(code, int(k)))


main()
