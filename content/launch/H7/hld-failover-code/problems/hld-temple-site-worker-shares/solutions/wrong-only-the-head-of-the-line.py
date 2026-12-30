class Workers:
    def __init__(self, total, services):
        self.total, self.services = total, services
        self.count = {name: 0 for name in services}
        self.running = {}  # page -> service
        self.waiting = {}  # page -> service, in order of arrival

    def may_start(self, service):
        if self.count[service] >= self.services[service][1]:
            return False
        claimed = 0
        for name, (keep, most, line) in self.services.items():
            count = self.count[name] + (1 if name == service else 0)
            claimed += max(count, keep)
        return claimed <= self.total

    def start(self, page, service):
        self.running[page] = service
        self.count[service] += 1

    def arrive(self, page, service):
        if self.may_start(service):
            self.start(page, service)
            return "run"
        if list(self.waiting.values()).count(service) < self.services[service][2]:
            self.waiting[page] = service
            return "wait"
        return "refused"

    def finish(self, page):
        self.count[self.running.pop(page)] -= 1
        open_now = {name for name in self.services if self.may_start(name)}
        for other, service in self.waiting.items():
            if service in open_now:
                del self.waiting[other]
                self.start(other, service)
                return other
            return None
        return None

    def leave(self, page):
        del self.waiting[page]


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
