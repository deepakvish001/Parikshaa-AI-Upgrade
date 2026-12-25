A student's mess account has a balance, `0` at the start. Every change is written into the passbook.

**Write the class `MessAccount`.** It is made as `MessAccount(store)`; `store.get()` reads the balance and `store.put(v)` writes a new balance, which also adds a line to the passbook. It has two methods, and threads may call them at any time:

- `charge(x)` adds `x` (negative for a refund) to the balance with one `put`.
- `charge_all(amounts)` calls `self.charge(a)` for every `a` in `amounts`, in order. No charge from another thread may come between them. Go through `amounts` with one `for` loop; it can be read only once.

The program around the class is written for you. During a `charge_all`, another thread may try to `charge` a visitor's meal; it must land after the whole batch. A program that can never go on prints `STUCK`.
