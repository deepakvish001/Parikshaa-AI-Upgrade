import re
import sys

def read_tag(label):
    m = re.search(r"([A-Z]{2})-([0-9]{4})/([0-9]{1,2})(?= |$)", label)
    if m is None:
        return None
    return m.group(1), int(m.group(2)), int(m.group(3))


def main():
    data = sys.stdin.read().split("\n")
    good = 0
    for i in range(int(data[0])):
        t = read_tag(data[1 + i])
        if t is None:
            print("NO")
        else:
            good += 1
            print(t[0], t[1], t[2])
    print(f"good={good}")


main()
