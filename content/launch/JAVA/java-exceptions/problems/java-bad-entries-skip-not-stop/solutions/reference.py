import re
import sys


def whole(text):
    if re.fullmatch(r"[+-]?[0-9]+", text) and -2147483648 <= int(text) <= 2147483647:
        return int(text)
    return None


def judge(slip, rooms):
    found = []
    for item in slip.split(","):
        if item.count(":") != 1:
            return "format", None
        left, right = item.split(":")
        room, amount = whole(left), whole(right)
        if room is None or room < 1 or room > rooms:
            return "room", None
        if amount is None or amount < 1 or amount > 5000:
            return "amount", None
        found.append((room, amount))
    return None, found


def main():
    data = sys.stdin.read().split()
    n, rooms = int(data[0]), int(data[1])
    paid = [0] * (rooms + 1)
    accepted = 0
    for i in range(n):
        reason, found = judge(data[2 + i], rooms)
        if reason:
            print(f"line {i + 1}: {reason}")
            continue
        accepted += 1
        for room, amount in found:
            paid[room] += amount
    print("accepted", accepted)
    print("total", sum(paid))
    print("rooms", *paid[1:])


main()
