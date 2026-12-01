import sys


def run_trolley(ops):
    # Two stacks. left_val holds the left part of the row with the leftmost book on top (at the
    # end of the list); right_val holds the right part with the rightmost book on top. Next to
    # each book we keep the biggest thickness from the bottom of its stack up to that book.
    left_val, left_max = [], []
    right_val, right_max = [], []

    def push(vals, maxs, x):
        vals.append(x)
        maxs.append(x if not maxs else max(maxs[-1], x))

    def refill(src_val, src_max, dst_val, dst_max):
        # dst is empty. Move the half of src that is nearest to dst's end of the row (the bottom
        # half of src, at least one book) and rebuild the running maxima of both stacks.
        half = (len(src_val) + 1) // 2
        moving = src_val[:half]
        staying = src_val[half:]
        src_val.clear()
        src_max.clear()
        for x in staying:
            push(src_val, src_max, x)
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
                moved = len(left_val)  # viz: split
            left_val.pop()
            left_max.pop()
        elif op[0] == 4:
            if not right_val:
                refill(left_val, left_max, right_val, right_max)
                moved = len(right_val)  # viz: split
            right_val.pop()
            right_max.pop()
        else:
            best = -1
            if left_max:
                best = left_max[-1]
            if right_max and right_max[-1] > best:
                best = right_max[-1]
            answers.append(best)  # viz: answer
    return answers


def main():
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


main()
