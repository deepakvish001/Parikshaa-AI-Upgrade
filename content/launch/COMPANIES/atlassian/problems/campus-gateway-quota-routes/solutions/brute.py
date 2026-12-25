import sys


def main():
    lines = sys.stdin.read().split("\n")
    w, q = map(int, lines[0].split())
    routes = {}
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "ADD":
            print("REPLACED" if part[1] in routes else "ADDED")
            routes[part[1]] = [part[2], int(part[3]), []]
        elif part[0] == "DEL":
            if part[1] in routes:
                del routes[part[1]]
                print("DELETED")
            else:
                print("ERR not_found")
        else:
            t = int(part[1])
            words = part[2].split("/")[1:]
            found = []
            for pattern, route in routes.items():
                want = pattern.split("/")[1:]
                if want[-1] == "**":
                    fits = len(words) >= len(want)
                    head = want[:-1]
                else:
                    fits = len(words) == len(want)
                    head = want
                if fits and all(a == "*" or a == b for a, b in zip(head, words)):
                    key = [{"*": 1, "**": 2}.get(a, 0) for a in want]
                    found.append((key, route))
            found.sort(key=lambda item: item[0])
            answer = "ERR limit" if found else "ERR no_route"
            for key, route in found:
                if sum(1 for x in route[2] if x > t - w) < route[1]:
                    route[2].append(t)
                    answer = route[0]
                    break
            print(answer)


main()
