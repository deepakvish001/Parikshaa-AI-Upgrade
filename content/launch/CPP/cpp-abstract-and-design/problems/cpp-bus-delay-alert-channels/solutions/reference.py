import sys


def main():
    rows = sys.stdin.read().split("\n")
    people = []
    for row in rows[1:int(rows[0]) + 1]:
        words = row.split()
        if words[0] == "add":
            people.append([words[1], words[2], 0])
            continue
        msg = words[1]
        done = 0
        for p in people:
            kind, name, seen = p
            if kind == "sms":
                print("SMS " + name + ": " + msg[0:12])
            elif kind == "app":
                p[2] = seen + 1
                print("APP %s #%d: %s" % (name, p[2], msg))
            elif msg.startswith("!"):
                print("SPEAKER " + name + ": " + msg[1:].upper())
            else:
                continue
            done += 1
        print("sent", done)


main()
