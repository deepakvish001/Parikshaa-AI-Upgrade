import sys

# Mistake: when half a stack is moved, the books that stay keep their OLD running maxima, which
# were measured from the old bottom, so they still count the books that just moved away.


def run_trolley(ops):
    left_val, left_max = [], []
    right_val, right_max = [], []

    def push(vals, maxs, x):
        vals.append(x)
        maxs.append(x if not maxs else max(maxs[-1], x))

    def refill(src_val, src_max, dst_val, dst_max):
        half = (len(src_val) + 1) // 2
        moving = src_val[:half]
        del src_val[:half]
        del src_max[:half]  # the maxima that stay are not recomputed
        for x in reversed(moving):
            push(dst_val, dst_max, x)

    answers = []
    for op in ops:
        if op[0] == 1:
            push(left_val, left_max, op[1])
        elif op[0] == 2:
            push(right_val, right_max, op[1])
        elif op[0] == 3:
            if not left_val:
                refill(right_val, right_max, left_val, left_max)
            left_val.pop()
            left_max.pop()
        elif op[0] == 4:
            if not right_val:
                refill(left_val, left_max, right_val, right_max)
            right_val.pop()
            right_max.pop()
        else:
            best = -1
            if left_max:
                best = left_max[-1]
            if right_max and right_max[-1] > best:
                best = right_max[-1]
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
