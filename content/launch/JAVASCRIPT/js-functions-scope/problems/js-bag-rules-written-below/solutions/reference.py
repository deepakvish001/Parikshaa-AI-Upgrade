import sys


def main():
    words = sys.stdin.read().split()
    n = int(words[0])
    count = {}
    out = []
    for pin in words[1:n + 1]:
        good = len(pin) == 6 and all(c in "0123456789" for c in pin) and pin[0] != "0"
        if not good:
            bag = "RETURN"
        else:
            d = int(pin[0])
            if d <= 2:
                bag = "NORTH"
            elif d <= 4:
                bag = "WEST"
            elif d <= 6:
                bag = "SOUTH"
            elif d <= 8:
                bag = "EAST"
            else:
                bag = "ARMY"
        count[bag] = count.get(bag, 0) + 1
        out.append(f"{bag} {count[bag]}")
    print("\n".join(out))


main()
