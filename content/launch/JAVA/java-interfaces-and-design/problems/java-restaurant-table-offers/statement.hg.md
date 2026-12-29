50 restaurant tables ke liye `Offer`, `Billable` aur `Table` likho. Har table dishes ke prices aur **ek offer** rakhti hai; nayi table ka offer `none`.

| offer | kitne rupees kam |
|---|---|
| `none x` | 0 |
| `flat x` | `x`, par tabhi jab food total kam se kam `3 × x` ho |
| `percent x` | food total ka `x`%, neeche round, zyada se zyada 150 |
| `star x` | table ki **sabse mehengi** dish ka `x`%, neeche round |

Offer **poochne ke waqt** table par jo hai us par lagta hai, offer chunne ke baad jodi dishes par bhi.

- interface `Offer`: `long off(long food, long costliest)` aur `static Offer of(String word, int x)`, baaki words par `null`;
- interface `Billable`: `long food()`, `long off()` aur `default long due()`: `after = food() - off()` lo aur `after / 20` service charge jodo;
- class `Table implements Billable, Comparable<Table>`: `Table()`, `void add(int price)`, `void use(Offer o)`; tables `due()` se compare hoti hain.

Commands wala program likha hua hai.
