import sys
import numpy as np


def fill(s):
    """Tables [place, length]: a name with _s is held by the first place of the span, with _e by the last one."""
    n = s.shape[0]
    zero = np.zeros((n, n), dtype=np.int64)
    right_s, right_e, left_s, left_e = zero.copy(), zero.copy(), zero.copy(), zero.copy()
    link_right_s, link_left_e = zero.copy(), zero.copy()
    cut_link, cut_right, cut_left = zero.copy(), zero.copy(), zero.copy()
    for k in range(1, n):
        m = n - k
        rows = np.arange(m)
        meet = right_s[:m, :k] + left_e[k:, :k][:, ::-1]
        cut_link[:m, k] = meet.argmax(axis=1)
        best = meet[rows, cut_link[:m, k]]
        link_right_s[:m, k] = best + np.diagonal(s, k)
        link_left_e[k:, k] = best + np.diagonal(s, -k)
        table = link_right_s[:m, 1:k + 1] + right_e[k:, :k][:, ::-1]
        cut = table.argmax(axis=1)
        cut_right[:m, k] = cut + 1
        right_s[:m, k] = right_e[k:, k] = table[rows, cut]
        table = left_s[:m, :k] + link_left_e[k:, 1:k + 1][:, ::-1]
        cut = table.argmax(axis=1)
        cut_left[:m, k] = cut
        left_s[:m, k] = left_e[k:, k] = table[rows, cut]
    return right_s, left_e, cut_link, cut_right, cut_left


def best_tree(score):
    n = score.shape[0] - 1
    free = score.copy()
    np.fill_diagonal(free, -10**9)
    pick = free[:, 1:].argmax(axis=0)
    return int(free[pick, np.arange(1, n + 1)].sum()), pick.tolist()
    right_s, left_e, cut_link, cut_right, cut_left = fill(score[1:, 1:])
    places = np.arange(n)
    totals = score[0, 1:] + left_e[places, places] + right_s[places, n - 1 - places]
    top = int(totals.argmax())
    heads = [0] * n
    todo = [("left", 0, top), ("right", top, n - 1)]
    while todo:
        kind, i, j = todo.pop()
        if i == j:
            continue
        if kind == "right":
            c = i + int(cut_right[i, j - i])
            todo += [("link right", i, c), ("right", c, j)]
        elif kind == "left":
            c = i + int(cut_left[i, j - i])
            todo += [("left", i, c), ("link left", c, j)]
        else:
            if kind == "link right":
                heads[j] = i + 1
            else:
                heads[i] = j + 1
            c = i + int(cut_link[i, j - i])
            todo += [("right", i, c), ("left", c + 1, j)]
    return int(totals[top]), heads


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = np.array(data[at:at + (n + 1) ** 2], dtype=np.int64).reshape(n + 1, n + 1)
        at += (n + 1) ** 2
        total, heads = best_tree(score)
        print(int(total))
        print(" ".join(str(int(h)) for h in heads))


main()
