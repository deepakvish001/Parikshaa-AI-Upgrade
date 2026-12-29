class Expr:
    def number(self):
        return -1


class Num(Expr):
    def __init__(self, value):
        self.value = value

    def number(self):
        return self.value

    def accept(self, visitor):
        return visitor.visit_num(self)

    def __str__(self):
        return str(self.value)


class Var(Expr):
    def __init__(self, name):
        self.name = name

    def accept(self, visitor):
        return visitor.visit_var(self)

    def __str__(self):
        return self.name


class Add(Expr):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def accept(self, visitor):
        return visitor.visit_add(self)

    def __str__(self):
        return f"({self.left}+{self.right})"


class Mul(Expr):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def accept(self, visitor):
        return visitor.visit_mul(self)

    def __str__(self):
        return f"({self.left}*{self.right})"


class Rebuild:
    def visit_num(self, node):
        return node  # TODO

    def visit_var(self, node):
        return node

    def visit_add(self, node):
        return node

    def visit_mul(self, node):
        return node


class Replace(Rebuild):
    def __init__(self, name, expr):
        pass


class Simplify(Rebuild):
    pass


# ---- The program around your classes. ----
class Raise(Rebuild):
    def __init__(self, step):
        self.step = step

    def visit_num(self, node):
        return Num(node.value + self.step)


def main():
    saved = {}
    for _ in range(int(input())):
        name, s, *a = input().split()
        if name == "num":
            saved[s] = Num(int(a[0]))
        elif name == "var":
            saved[s] = Var(a[0])
        elif name == "add":
            saved[s] = Add(saved[a[0]], saved[a[1]])
        elif name == "mul":
            saved[s] = Mul(saved[a[0]], saved[a[1]])
        elif name == "show":
            print(saved[s])
        else:
            old = saved[s]
            if name == "simplify":
                new = old.accept(Simplify())
            elif name == "replace":
                new = old.accept(Replace(a[0], saved[a[1]]))
            elif name == "raise":
                new = old.accept(Raise(int(a[0])))
            else:
                new = old.accept(Replace(a[0], Num(int(a[1])))).accept(Simplify())
            print(new, "same" if new is old else "new")


main()
