import sys


def main():
    words = sys.stdin.read().split()
    k = int(words[0])
    values = []
    stack = []
    balls = 0
    i = 1
    while i < len(words):
        w = words[i]
        if w == "(":
            stack.append([words[i + 1], 0])
            i += 2
            continue
        if w == ")":
            name, total = stack.pop()
            values.append((f"{name} {total}", balls))
            if stack:
                stack[-1][1] += total
            else:
                final = total
        else:
            balls += 1
            stack[-1][1] += int(w)
            values.append((w, balls))
        i += 1
    out = [f"{v} {b}" for v, b in values[:k]]
    if k > len(values):
        out.append(f"total {final}")
    print("\n".join(out))


main()
