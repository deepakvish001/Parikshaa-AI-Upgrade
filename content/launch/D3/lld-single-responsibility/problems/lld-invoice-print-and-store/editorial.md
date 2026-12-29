## Problem

**Give counting, writing and storing a class each.**

```text
Input           Output
8               35
open 7          bill 7: tea 2x10, bun 1x15 = 35
item tea 10 2   sms 7: 2 items, 35 rupees
item bun 15 1   bill 7: tea 2x10, bun 1x15 = 35
total
paper
sms
save paper
find paper 7
```

The items cost 20 and 15, so the total is 35. Both printers read the same invoice, and the paper store returns what the paper printer wrote.

## Understand The Problem

- `Invoice` shows `number()`, `items()` and `total()`. It knows no text at all.
- A printer turns an invoice into words and remembers nothing.
- A store keeps finished texts. Which words they hold is the printer's affair.

> **Note:** One responsibility means one reason to change, not one method.

## Coming Up With The Solution

### Example 1: a tailor's shop with two stores

Bill 9 holds one shirt for 300 and is saved on paper. Then a button for 5 comes, and the bill is saved as SMS. The paper store still says 300, the SMS store says 2 items and 305 rupees.

**Why this example?** The two stores have different printers and different moments, and neither disturbs the other.

### Brute force

Keep one class and add `smsText`, `saveSms` and a second shelf. It works today. But every new text and every new place to store opens the class that counts the money, and each time the counting can break.

### Optimal

`Invoice` only holds items and adds them up. `PaperPrinter` builds the line from what the invoice shows. `InvoiceStore` gets a printer in its constructor, asks it once in `save` and keeps the answer in a map of its own. A new text is now a new printer, and the other two classes stay as they are.

```text
  Invoice                  «interface»
  addItem, number   <----   Printer   <------- InvoiceStore
  items, total      reads  text(invoice)  has  save, find
                            ^        ^
                            |        |
                   PaperPrinter    SmsPrinter (the program's)
```

## Writing The Solution

Make one `Invoice`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a command, k items and the extra space is O(k) for a saved text.

Common mistake: Letting the store make its own `PaperPrinter`. The classes look apart, but the store still decides how a text looks, so the SMS store cannot exist without changing it.

**Ask who could want a change; two different people mean two classes.**
