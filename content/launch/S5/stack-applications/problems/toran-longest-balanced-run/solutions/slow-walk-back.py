import sys

OPEN_OF = {")": "(", "]": "[", "}": "{"}


def longest_balanced(s):
    # Marks matched beads, and after every match walks left to measure the run.
    stack, done = [], [False] * len(s)
    best, start = 0, 0
    for i, c in enumerate(s):
        if c in "([{":
            stack.append(i)
        elif stack and s[stack[-1]] == OPEN_OF[c]:
            done[stack.pop()] = done[i] = True
            j = i
            while j >= 0 and done[j]:
                j -= 1
            if i - j > best:
                best, start = i - j, j + 2
        else:
            stack = []
    return best, start


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        best, start = longest_balanced(data[1 + q])
        out.append(f"{best} {start}")
    sys.stdout.write("\n".join(out) + "\n")


main()
