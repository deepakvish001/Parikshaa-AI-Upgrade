import sys
from contextlib import contextmanager


@contextmanager
def occupy(board, p, train, log):
    if board[p] is not None:
        raise RuntimeError("busy")
    board[p] = train
    log.append(f"in {p} {train}")
    try:
        yield sum(1 for name in board.values() if name is not None)
    except Exception:
        pass
    finally:
        board[p] = None
        log.append(f"out {p} {train}")


def work(board, pairs, fails, log):
    if not pairs:
        if fails:
            raise KeyError("signal")
        return
    p, train = pairs[0]
    with occupy(board, p, train, log) as busy:
        log.append(f"busy {busy}")
        work(board, pairs[1:], fails, log)


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    board = {i + 1: (None if name == "-" else name) for i, name in enumerate(lines[1].split())}
    for line in lines[2:q + 2]:
        words = line.split()
        pairs = [(int(words[1 + 2 * i]), words[2 + 2 * i]) for i in range(int(words[0]))]
        log = []
        try:
            work(board, pairs, words[-1] == "fail", log)
            log.append("done")
        except RuntimeError:
            log.append("refused")
        except KeyError:
            log.append("failed")
        print(", ".join(log) + " | " + " ".join(board[i] or "-" for i in range(1, n + 1)))


main()
