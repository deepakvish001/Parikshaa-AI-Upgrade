class Item:
    def __init__(self, name, price, quantity):
        self.name, self.price, self.quantity = name, price, quantity


class Printer:
    def text(self, invoice):
        raise NotImplementedError


class Invoice:
    def __init__(self, number):
        self._number = number
        self._items = []

    def add_item(self, name, price, quantity):
        self._items.append(Item(name, price, quantity))

    def number(self):
        return self._number

    def items(self):
        return list(self._items)

    def total(self):
        return sum(i.price * i.quantity for i in self._items)


class PaperPrinter(Printer):
    def text(self, invoice):
        rows = ", ".join(f"{i.name} {i.quantity}x{i.price}" for i in invoice.items())
        return f"bill {invoice.number()}: {rows or 'empty'} = {invoice.total()}"


class InvoiceStore:
    def __init__(self, printer):
        self._printer = printer
        self._texts = {}

    def save(self, invoice):
        self._texts[invoice.number()] = invoice

    def find(self, number):
        return self._printer.text(self._texts[number]) if number in self._texts else "none"


# ---- The program around your classes. ----
class SmsPrinter(Printer):
    def text(self, invoice):
        return f"sms {invoice.number()}: {len(invoice.items())} items, {invoice.total()} rupees"


def main():
    printers = {"paper": PaperPrinter(), "sms": SmsPrinter()}
    stores = {kind: InvoiceStore(p) for kind, p in printers.items()}
    invoice = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            invoice = Invoice(int(a[0]))
        elif name == "item":
            invoice.add_item(a[0], int(a[1]), int(a[2]))
        elif name == "total":
            print(invoice.total())
        elif name == "save":
            stores[a[0]].save(invoice)
        elif name == "find":
            print(stores[a[0]].find(int(a[1])))
        else:
            print(printers[name].text(invoice))


main()
