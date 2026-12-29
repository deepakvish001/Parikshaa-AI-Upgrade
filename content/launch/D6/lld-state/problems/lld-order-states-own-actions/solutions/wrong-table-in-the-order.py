class OrderState:
    def name(self):
        raise NotImplementedError

    def actions(self):
        raise NotImplementedError

    def perform(self, action, order):
        raise NotImplementedError


class FinalState(OrderState):
    def __init__(self, name):
        self._name = name

    def name(self):
        return self._name

    def actions(self):
        return []


class PlacedState(OrderState):
    def name(self):
        return "placed"

    def actions(self):
        return ["cancel", "pay"]

    def perform(self, action, order):
        if action == "pay":
            order.move_to(PaidState())
            return f"paid {order.amount()}"
        order.move_to(FinalState("cancelled"))
        return "cancelled, nothing to pay back"


class PaidState(OrderState):
    def name(self):
        return "paid"

    def actions(self):
        return ["cancel", "ship"]

    def perform(self, action, order):
        if action == "ship":
            order.move_to(ShippedState())
            return "on the way"
        order.move_to(FinalState("cancelled"))
        return f"cancelled, {order.amount()} paid back"


class ShippedState(OrderState):
    missed = 0

    def name(self):
        return "shipped"

    def actions(self):
        return ["deliver", "miss"]

    def perform(self, action, order):
        if action == "deliver":
            order.move_to(DeliveredState())
            return "delivered"
        self.missed += 1
        if self.missed < 3:
            return f"nobody home, try {self.missed}"
        order.move_to(FinalState("cancelled"))
        return f"sent back, {order.amount()} paid back"


class DeliveredState(OrderState):
    def name(self):
        return "delivered"

    def actions(self):
        return ["return"]

    def perform(self, action, order):
        order.move_to(FinalState("returned"))
        return f"returned, {order.amount()} paid back"


class Order:
    def __init__(self, amount, start):
        self._amount = amount
        self._state = start
        self._history = [start.name()]

    def amount(self):
        return self._amount

    def state(self):
        return self._state

    def move_to(self, state):
        self._state = state
        self._history.append(state.name())

    def actions(self):
        return list(self._state.actions())

    def act(self, action):
        table = {"placed": ["cancel", "pay"], "paid": ["cancel", "ship"], "shipped": ["deliver", "miss"], "delivered": ["return"]}
        if action not in table.get(self._state.name(), []):
            return f"cannot {action} while {self._state.name()}"
        return self._state.perform(action, self)

    def history(self):
        return list(self._history)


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
