import json


class LiveAnswer:
    def __init__(self):
        self.rest = b""
        self.parts = {}
        self.open = set()

    def feed(self, piece):
        *lines, self.rest = (self.rest + piece).split(b"\n")
        new = {}
        for line in lines:
            if not line:
                continue
            event = json.loads(line.decode("utf-8"))
            name = event["part"]
            if name not in self.parts:
                self.parts[name] = ""
                self.open.add(name)
            if "text" in event:
                self.parts[name] += event["text"]
                new[name] = new.get(name, "") + event["text"]
            if event.get("end"):
                self.open.discard(name)
        return new

    def close(self):
        try:
            json.loads(self.rest.decode("utf-8"))
        except ValueError:
            pass
        else:
            self.feed(b"\n")
        return {"parts": self.parts, "unfinished": sorted(self.open)}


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
