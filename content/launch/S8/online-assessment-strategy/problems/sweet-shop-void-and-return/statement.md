The billing screen of a sweet shop shows one bill. It starts empty. The cashier presses these keys:

- `S p`: scan an item of price `p`. It is added at the end of the bill.
- `V`: void the last item that is on the bill.
- `B`: bring back the item that was voided most recently. It goes to the end of the bill.

A **new scan clears the memory of voided items**: after `S`, nothing voided earlier can be brought back. `V` on an empty bill does nothing. `B` with nothing to bring back does nothing.

**After each key, find the total of the bill.** Write the function `billTotals(key, price)` (in Python and C: `bill_totals`) that returns these totals.
