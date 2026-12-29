class Payments:
    def pay(self, order, rupees):
        raise NotImplementedError

    def collected(self):
        raise NotImplementedError


class OldGateway:
    """The old class. Paise as 8 digits go in, a code comes out."""

    def __init__(self, balance):
        self.paise, self.busy, self.fault = balance * 100, 0, False
        self.done, self.calls = set(), []

    def do_txn(self, amount, order):
        self.calls.append(f"{amount}:{order}")
        if self.busy > 0:
            self.busy -= 1
            return "91"
        if self.fault:
            self.fault = False
            return "05"
        if len(amount) != 8:
            return "30"
        if order in self.done:
            return "94"
        if int(amount) > self.paise:
            return "51"
        self.paise -= int(amount)
        self.done.add(order)
        return "00"


class GatewayPayments(Payments):
    WORDS = {"00": "paid", "51": "no-money", "94": "already-paid", "91": "try-later"}

    def __init__(self, gateway):
        self._gateway = gateway
        self._collected = 0

    def pay(self, order, rupees):
        if not 1 <= rupees <= 99999:
            return "bad-amount"
        amount = f"{rupees * 100:08d}"
        for _ in range(3):
            code = self._gateway.do_txn(amount, order)
            if code != "91":
                break
        if code == "00":
            GatewayPayments.total = getattr(GatewayPayments, "total", 0) + rupees
        return self.WORDS.get(code, "failed")

    def collected(self):
        return getattr(GatewayPayments, "total", 0)


# ---- The program around your classes. ----
def main():
    gateways, shops = {}, {}
    for _ in range(int(input())):
        name, shop, *rest = input().split()
        if name == "shop":
            gateways[shop] = OldGateway(int(rest[0]))
            shops[shop] = GatewayPayments(gateways[shop])
        elif name == "pay":
            print(shops[shop].pay(rest[0], int(rest[1])))
        elif name == "busy":
            gateways[shop].busy = int(rest[0])
        elif name == "fault":
            gateways[shop].fault = True
        elif name == "collected":
            print(shops[shop].collected())
        else:
            print(" ".join(gateways[shop].calls) or "-")
            gateways[shop].calls = []


main()
