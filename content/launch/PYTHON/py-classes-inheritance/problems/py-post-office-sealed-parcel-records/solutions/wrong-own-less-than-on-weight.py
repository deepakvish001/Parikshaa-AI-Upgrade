import sys
from dataclasses import dataclass, field, replace


@dataclass(frozen=True)
class Parcel:
    day: int
    weight: int
    code: str
    note: str = field(compare=False)

    def __lt__(self, other):
        return (self.day, self.code, self.weight) < (other.day, other.code, other.weight)

    def __gt__(self, other):
        return other < self


def main():
    rows = sys.stdin.read().split("\n")
    arrived = []
    kept = {}
    seen = set()
    for row in rows[1:int(rows[0]) + 1]:
        p = row.split()
        if p[0] == "ADD":
            parcel = Parcel(int(p[1]), int(p[2]), p[3], p[4])
            arrived.append(parcel)
            before = len(seen)
            seen.add(parcel)
            if len(seen) > before:
                kept[(parcel.day, parcel.weight, parcel.code)] = parcel.note
                print("new")
            else:
                print("repeat")
        elif p[0] == "ORDER":
            print(" ".join(x.code for x in sorted(seen)) if seen else "empty")
        elif p[0] == "FIRST":
            if seen:
                low = min(seen)
                print(low.code, low.note)
            else:
                print("empty")
        else:
            a = arrived[int(p[1]) - 1]
            if p[0] == "CMP":
                b = arrived[int(p[2]) - 1]
                print("same" if a == b else "less" if a < b else "more")
            elif p[0] == "SET":
                try:
                    a.weight = int(p[2])
                    result = "changed"
                except AttributeError:
                    result = "locked"
                print(result, a.weight)
            else:
                copy = replace(a, day=int(p[2]))
                print(copy.day, a.day)


main()
