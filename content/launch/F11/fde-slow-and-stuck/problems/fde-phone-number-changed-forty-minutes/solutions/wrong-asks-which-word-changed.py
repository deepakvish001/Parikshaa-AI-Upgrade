import sys
import json
import zlib


class Machine:
    """The drawing machine; it remembers what it was asked for."""

    def __init__(self):
        self.made, self.again = set(), 0

    def draw(self, kind, inputs, ink):
        asked = (kind, tuple(inputs), ink)
        self.again += asked in self.made
        self.made.add(asked)
        if self.again > 100000:
            sys.exit("more than 100000 drawings made again")
        if kind == "initials":
            text = "".join(x[:1] for x in inputs)
        elif kind == "line":
            text = " & ".join(inputs)[:40]
        elif kind == "caps":
            text = " ".join(inputs).upper()[:40]
        else:
            text = "#%05d" % (zlib.crc32("|".join(inputs).encode()) % 100000)
        return text if ink is None else text + " in " + ink


class Suite:
    def __init__(self, parts, draw):
        self.parts, self.draw, self.kept = parts, draw, {}

    def pieces(self, words, ink):
        known = {}

        def below(name):
            return {name} if name in words else {w for s in self.parts[name]["of"] for w in below(s)}

        def piece(name):
            if name in words:
                return words[name]
            if name not in known:
                part = self.parts[name]
                inputs = [piece(source) for source in part["of"]]
                used = ink if part["ink"] else None
                key = (name, tuple((w, words[w]) for w in sorted(below(name))), ink)
                if key not in self.kept:
                    self.kept[key] = self.draw(part["kind"], inputs, used)
                known[name] = self.kept[key]
            return known[name]

        return {name: piece(name) for name in self.parts}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        machine = Machine()
        suite = Suite(case["parts"], machine.draw)
        words, ink = dict(case["words"]), case["ink"]
        rounds = [suite.pieces(dict(words), ink)]
        for change in case["changes"]:
            words.update(change.get("words", {}))
            ink = change.get("ink", ink)
            rounds.append(suite.pieces(dict(words), ink))
        print(json.dumps({"rounds": rounds, "drawings": len(machine.made), "again": machine.again}, sort_keys=True))


main()
