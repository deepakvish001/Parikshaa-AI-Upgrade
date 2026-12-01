import sys
from collections import deque

# Slow idea (right answers, too slow): keep the row in a deque and scan the whole row at every
# question. With 5 * 10^4 books and 5 * 10^4 questions that is 2.5 * 10^9 steps.


def run_trolley(ops):
    row = deque()
    answers = []
    for op in ops:
        if op[0] == 1:
            row.appendleft(op[1])
        elif op[0] == 2:
            row.append(op[1])
        elif op[0] == 3:
            row.popleft()
        elif op[0] == 4:
            row.pop()
        else:
            best = -1
            for x in row:
                if x > best:
                    best = x
            answers.append(best)
    return answers


data = sys.stdin.buffer.read().split()
q = int(data[0])
ops = []
pos = 1
for _ in range(q):
    code = int(data[pos])
    pos += 1
    if code <= 2:
        ops.append((code, int(data[pos])))
        pos += 1
    else:
        ops.append((code,))
answers = run_trolley(ops)
if answers:
    sys.stdout.write("\n".join(map(str, answers)) + "\n")
