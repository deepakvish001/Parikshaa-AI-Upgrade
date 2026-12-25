import sys
from collections import deque


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    train = deque()
    undo_log = []
    redo_log = []

    def do(kind, x):
        if kind == "1":
            train.append(x)
            return x
        if not train:
            return None
        if kind == "2":
            return train.pop()
        train.rotate(-1)
        return 0

    def state():
        return [str(len(train))] + ([train[0], train[-1]] if train else [])

    out = []
    for _ in range(q):
        kind = next(data)
        ok = False
        if kind in "123":
            x = next(data) if kind == "1" else None
            got = do(kind, x)
            if got is not None:
                ok = True
                undo_log.append((kind, got))
                redo_log.clear()
        elif kind == "4" and undo_log:
            ok = True
            k, v = undo_log.pop()
            if k == "1":
                train.pop()
            elif k == "2":
                train.append(v)
            else:
                train.rotate(1)
            redo_log.append((k, v))
        elif kind == "5" and redo_log:
            ok = True
            k, v = redo_log.pop()
            undo_log.append((k, do(k, v)))
        if kind in "45":
            out.append(" ".join(["yes" if ok else "no"] + state()))
        elif not ok:
            out.append("no")
    out.append(" ".join(state()))
    print("\n".join(out))


main()
