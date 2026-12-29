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
    def __init__(self, store):
        self._store = store
        self._reply = None

    def fill(self, reply):
        self._reply = reply

    def ready(self):
        return self._reply is not None

    def value(self):
        if self._reply is None:
            return self._store._remote.send([Op("get", self._key(), "")])[0]
        return self._reply

    def _key(self):
        at = next(i for i, r in enumerate(self._store._replies) if r is self)
        return self._store._ops[at].key


class BatchedStore(Store):
    def __init__(self, remote, max_batch):
        self._remote = remote
        self._max_batch = max_batch
        self._start_batch()

    def _start_batch(self):
        self._ops = []
        self._replies = []  # for each op: who waits for its reply, or None
        self._shared = {}  # key -> the waiting reply a new get may share

    def put(self, key, value):
        self._shared.pop(key, None)
        self._add(Op("put", key, value), None)

    def get(self, key):
        if key in self._shared:
            return self._shared[key]
        reply = WaitingReply(self)
        self._shared[key] = reply
        self._add(Op("get", key, ""), reply)
        return reply

    def _add(self, op, reply):
        self._ops.append(op)
        self._replies.append(reply)
        if len(self._ops) == self._max_batch:
            self.flush()

    def flush(self):
        if not self._ops:
            return
        ops, replies = self._ops, self._replies
        self._start_batch()
        for reply, text in zip(replies, self._remote.send(ops)):
            if reply is not None:
                reply.fill(text)

    def waiting(self):
        return len(self._ops)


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
