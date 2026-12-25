Ek restaurant mein 50 tables hain. Har table apni dishes ke daam aur **ek offer** rakhti hai. Nayi table ka offer `none` hota hai.

| offer | kitne rupees kam |
|---|---|
| `none x` | 0 |
| `flat x` | `x`, par tabhi jab khane ka total kam se kam `3 × x` ho |
| `percent x` | khane ke total ka `x`%, neeche round, zyada se zyada 150 |
| `star x` | table ki **sabse mehngi** dish ka `x`%, neeche round |

Offer us par lagta hai jo **poochhte waqt** table par hai, offer chunne ke baad aayi dishes par bhi.

**Likho:**

- interface `Offer` jisme `long off(long food, long costliest)` aur `static Offer of(String word, int x)` ho, jo kisi aur word par `null` lautaye;
- interface `Billable` jisme `long food()`, `long off()` aur `default long due()` ho: `after = food() - off()` lo aur `after / 20` service charge jodo;
- class `Table implements Billable, Comparable<Table>` jisme constructor `Table()`, `void add(int price)` aur `void use(Offer o)` ho. Tables `due()` se compare hoti hain.

Commands padhne aur print karne wala program likha hua hai.
