import json
import math
import sys


def refuse(word):
    raise ValueError(word)


def plain(x):
    if isinstance(x, float) and x.is_integer():
        return int(x)
    return x


def is_number(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def answer(text):
    try:
        v = json.loads(text, parse_constant=refuse)
    except ValueError:
        return "rejected: bad json"
    if not isinstance(v, dict):
        return "rejected: not an object"
    name = v.get("name")
    seat = v.get("seat")
    fare = v.get("fare")
    if not isinstance(name, str) or not name.strip():
        return "rejected: bad name"
    if not is_number(seat) or not 1 <= seat <= 40 or seat != int(seat):
        return "rejected: bad seat"
    if not is_number(fare) or not math.isfinite(fare) or fare <= 0:
        return "rejected: bad fare"
    ticket = {"name": name.strip(), "seat": int(seat), "fare": plain(fare)}
    return json.dumps(ticket, separators=(",", ":"), ensure_ascii=False)


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    print("\n".join(answer(lines[i]) for i in range(1, q + 1)))


main()
