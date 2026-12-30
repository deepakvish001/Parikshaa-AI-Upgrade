class Workers:
    def __init__(self, total, services):
        # TODO: the settings, who runs and who waits
        pass

    def arrive(self, page, service):
        return "run"

    def finish(self, page):
        return None

    def leave(self, page):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    total, s = [int(x) for x in input().split()]
    services = {}
    for _ in range(s):
        name, keep, most, line = input().split()
        services[name] = (int(keep), int(most), int(line))
    workers = Workers(total, services)
    status = {}
    for _ in range(q - 1 - s):
        words = input().split()
        page = words[1]
        if words[0] == "new":
            status[page] = workers.arrive(page, words[2])
            print(page, status[page])
        elif status[page] == "wait":
            workers.leave(page)
            print(page, "left")
        elif status[page] == "run":
            following = workers.finish(page)
            if following is None:
                print(page, "done")
            else:
                status[following] = "run"
                print(page, "done", following)


main()
