class OrderState:
    def name(self):
        raise NotImplementedError

    def actions(self):
        raise NotImplementedError

    def perform(self, action, order):
        raise NotImplementedError


class PlacedState(OrderState):
    def name(self):
        return "placed"

    def actions(self):
        return []  # TODO: this state, the states after it, and the order

    def perform(self, action, order):
        return ""


class Order:
    def __init__(self, amount, start):
        pass

    def amount(self):
        return 0

    def state(self):
        return None

    def move_to(self, state):
        pass

    def actions(self):
        return []

    def act(self, action):
        return ""

    def history(self):
        return []


# ---- The program around your classes. ----
class DraftState(OrderState):
    def __init__(self):
        self.allowed = ["submit"]

    def name(self):
        return "draft"

    def actions(self):
        return self.allowed

    def perform(self, action, order):
        order.move_to(PlacedState())
        return "sent in"


class CheckState(OrderState):
    def __init__(self, before):
        self.before, self.notes, self.allowed = before, 0, ["approve", "note"]

    def name(self):
        return "check"

    def actions(self):
        return self.allowed

    def perform(self, action, order):
        if action == "note":
            self.notes += 1
            return f"note {self.notes}"
        order.move_to(self.before)
        return "approved"


def show(words):
    print(" ".join(words) or "-")
    words.clear()


def main():
    orders = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name == "order":
            orders[who] = Order(int(rest[0]), PlacedState())
        elif name == "draft":
            orders[who] = Order(int(rest[0]), DraftState())
        elif name == "check":
            orders[who].move_to(CheckState(orders[who].state()))
        elif name == "act":
            print(orders[who].act(rest[0]))
        else:
            show(orders[who].actions() if name == "actions" else orders[who].history())


main()
