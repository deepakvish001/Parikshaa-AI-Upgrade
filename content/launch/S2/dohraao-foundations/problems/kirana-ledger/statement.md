Ramesh runs a kirana shop in Lucknow and keeps a **ledger** of one day. Every entry is one line:

- `+ amount item` means money **came in**, for example `+ 2000 sales` or `+ 500 udhaar` when a customer pays back;
- `- amount item` means money **went out**, for example `- 1200 rice` when he pays the rice supplier.

Amounts are whole rupees and can be very large, because the ledger also records the wholesale orders of the whole street.

The day starts with a balance of `0`. **Print the balance at the end of the day, and the item of the biggest single spend.**

The balance can be negative if more money went out than came in. If two spends share the biggest amount, print the item of the **first** one. If there is no `-` entry at all, print `NONE` as the item.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
