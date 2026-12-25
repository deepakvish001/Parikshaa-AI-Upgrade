A school canteen gives every order a token: 1, 2, 3, … in the order of arrival. Each order needs some `minutes` of cooking. The counter always serves the waiting order with the **fewest minutes**; among equal ones, the **smaller token**.

Sometimes a plate is returned by mistake and the clerk presses **undo**. Undo takes back the **latest serve that is not yet taken back**: that order waits again, with its old token and minutes. Undo can be pressed many times, going further back each time.

**Write the class `Counter`:**
- `void add(int minutes)` adds an order with the next token.
- `int serve()` serves one order and returns its token, or `-1` if none waits.
- `int undo()` takes back one serve and returns that token, or `-1` if there is nothing to take back.

The program around the class is written for you.
