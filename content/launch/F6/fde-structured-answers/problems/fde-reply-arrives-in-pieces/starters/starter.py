import json


class LiveAnswer:
    def __init__(self):
        self.parts = {}

    def feed(self, piece):
        # TODO: a piece may end in the middle of a line or a letter
        return {}

    def close(self):
        return {"parts": self.parts, "unfinished": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        rows = ["" if x is None else json.dumps(x, ensure_ascii=False) for x in case["lines"]]
        data = "".join(row + "\n" for row in rows).encode("utf-8")
        data = data[:len(data) - case["lost"]]
        places = [0] + case["cuts"] + [len(data)]
        live = LiveAnswer()
        shown = [live.feed(data[a:b]) for a, b in zip(places, places[1:])]
        print(json.dumps({"shown": shown, "end": live.close()}, sort_keys=True))


main()
