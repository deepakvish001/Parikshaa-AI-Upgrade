import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        name, city, g = data[1 + 3 * i: 4 + 3 * i]
        lines = [
            '"SPEED" POST',
            "  To:   " + name[:10].ljust(10) + "|",
            "  City: " + city,
            "",
            "  Weight: " + g.zfill(5) + " g",
            "  Charge: Rs %d.%02d" % divmod(2000 + 3 * int(g), 100),
            "  Sign:" + " " * 4,
            "Keep this slip safe till the parcel is delivered.",
            "---",
        ]
        text = "".join(x + "\n" for x in lines)
        print(len(lines))
        print(len(text))
        print(text.replace(" ", ".") + "END")


main()
