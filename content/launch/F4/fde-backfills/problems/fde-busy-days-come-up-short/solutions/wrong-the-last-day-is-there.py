import sys
import json


class Board:
    """The board's old server: at most `cap` rows an answer, and not a word about the rest."""

    def __init__(self, archive, cap):
        self.archive, self.cap, self.asked = archive, cap, []

    def fetch(self, a, b):
        self.asked.append([a, b])
        if len(self.asked) > 2000:
            sys.exit("more than 2000 requests: does your splitting end?")
        rows = [{"day": d, "kwh": v} for d in range(a, b + 1) for v in self.archive.get(str(d), [])]
        return rows[: self.cap]


def fetch_all(board, first, last, cap):
    rows, noted = [], []

    def ask(a, b):
        answer = board.fetch(a, b)
        if len(answer) == cap and a < b and answer[-1]["day"] < b:
            middle = a + (b - a + 1) // 2
            ask(a, middle - 1)
            ask(middle, b)
            return
        rows.extend(answer)
        if len(answer) == cap:
            noted.append(a)

    ask(first, last)
    return rows, noted


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        board = Board(case["archive"], case["cap"])
        rows, noted = fetch_all(board, case["first"], case["last"], case["cap"])
        days = [r["day"] for r in rows]
        print(json.dumps({"asked": board.asked, "rows": len(rows), "sum": sum(r["kwh"] for r in rows), "sorted": days == sorted(days), "noted": noted}, sort_keys=True))


main()
