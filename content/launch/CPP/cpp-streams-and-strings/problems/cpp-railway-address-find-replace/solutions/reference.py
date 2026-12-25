import sys


def main():
    lines = sys.stdin.read().split("\n")
    home, old, new = lines[:3]
    for s in lines[4:4 + int(lines[3])]:
        fixed = s.replace(old, new)
        pin = int(fixed.rsplit("-", 1)[1])
        city = fixed.split(",", 1)[0]
        order = "BEFORE" if city < home else "AFTER" if city > home else "SAME"
        print(f"{fixed}|{pin}|{order}")


main()
