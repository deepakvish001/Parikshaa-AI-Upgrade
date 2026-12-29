import sys
import json


class Server:
    """Plays the station server, its router and the clock."""

    def __init__(self, sales, notice):
        self.sales, self.notice = sales, notice
        self.clock, self.calls = 0, 0
        self.router_off, self.closed, self.stopped = None, False, False
        self.log, self.refused, self.lost = [], 0, 0
        self.running = [s for s in sales if s["at"] <= 0]
        self.coming = [s for s in sales if s["at"] > 0]

    def _call(self):
        self.calls += 1
        if self.calls > 20000:
            sys.exit("more than 20000 calls: does your loop end?")

    def say_not_ready(self):
        self._call()
        self.router_off = self.clock + self.notice
        self.log.append([self.clock, "not ready"])

    def close_door(self):
        self._call()
        self.closed = True
        self.log.append([self.clock, "door closed"])

    def open_sales(self):
        self._call()
        return [{"id": s["id"], "paid": s["at"] + s["pays"] <= self.clock} for s in self.running]

    def _leave(self, what, sale_id):
        self._call()
        self.log.append([self.clock, what + " " + sale_id])
        self.running = [s for s in self.running if s["id"] != sale_id]

    def keep(self, sale_id):
        self._leave("keep", sale_id)

    def cancel(self, sale_id):
        self._leave("cancel", sale_id)

    def stop(self):
        self._call()
        self.log.append([self.clock, "stop"])
        self.lost += len(self.running)
        self.running, self.stopped = [], True

    def now(self):
        self._call()
        return self.clock

    def sleep(self, s):
        self._call()
        for _ in range(s):
            self.clock += 1
            self.running = [x for x in self.running if x["at"] + x["takes"] > self.clock]
            while self.coming and self.coming[0]["at"] <= self.clock:
                sale = self.coming.pop(0)
                if self.stopped or self.router_off is not None and self.clock >= self.router_off:
                    continue
                if self.closed:
                    self.refused += 1
                else:
                    self.running.append(sale)


def shut_down(server, notice, limit):
    server.say_not_ready()
    server.sleep(notice)
    server.close_door()
    paid = {s["id"] for s in server.open_sales() if s["paid"]}
    while server.open_sales() and server.now() < limit:
        server.sleep(1)
    for sale in server.open_sales():
        if sale["id"] in paid:
            server.keep(sale["id"])
        else:
            server.cancel(sale["id"])
    server.stop()


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        server = Server(case["sales"], case["notice"])
        shut_down(server, case["notice"], case["limit"])
        server.sleep(case["notice"])
        print(json.dumps({"log": server.log, "refused": server.refused, "lost": server.lost + len(server.running)}, sort_keys=True))


main()
