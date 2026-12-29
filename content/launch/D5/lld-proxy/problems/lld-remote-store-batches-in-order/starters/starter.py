class Op:
    def __init__(self, kind, key, value):
        self.kind, self.key, self.value = kind, key, value


class Remote:
    def send(self, ops):
        raise NotImplementedError


class Later:
    def ready(self):
        raise NotImplementedError

    def value(self):
        raise NotImplementedError


class Store:
    def put(self, key, value):
        raise NotImplementedError

    def get(self, key):
        raise NotImplementedError

    def flush(self):
        raise NotImplementedError

    def waiting(self):
        raise NotImplementedError


class WaitingReply(Later):
    def ready(self):
        return False  # TODO

    def value(self):
        return ""


class BatchedStore(Store):
    def __init__(self, remote, max_batch):
        pass

    def put(self, key, value):
        pass

    def get(self, key):
        return WaitingReply()

    def flush(self):
        pass

    def waiting(self):
        return 0


# ---- The program around your classes. ----
class FarStore(Remote):
    def __init__(self):
        self.data, self.trips = {}, []

    def send(self, ops):
        self.trips.append(ops)
        replies = []
        for op in ops:
            if op.kind == "put":
                self.data[op.key] = op.value
                replies.append("ok")
            else:
                replies.append(self.data.get(op.key, "none"))
        return replies


def word(ops):
    return ",".join(f"put:{op.key}={op.value}" if op.kind == "put" else f"get:{op.key}" for op in ops)


def main():
    far, stores, laters = FarStore(), {}, []
    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "store":
            stores[a[0]] = BatchedStore(far, int(a[1]))
        elif cmd == "put":
            stores[a[0]].put(a[1], a[2])
        elif cmd == "get":
            laters.append(stores[a[0]].get(a[1]))
        elif cmd == "flush":
            stores[a[0]].flush()
        elif cmd == "waiting":
            print(stores[a[0]].waiting())
        elif cmd == "ready":
            print("yes" if laters[int(a[0]) - 1].ready() else "no")
        elif cmd == "value":
            print(laters[int(a[0]) - 1].value())
        else:
            print(" ".join(word(ops) for ops in far.trips) or "-")
            far.trips.clear()


main()
