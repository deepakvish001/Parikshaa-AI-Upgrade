The helpline's search finds texts about the right thing, and still the operators complain: "It read me last year's pension amount." "That rule is only for another district." "I speak Hindi with the caller and got the English copy, though a Hindi one exists." And sometimes: "Nothing found", although a good circular was there, in place 12.

Each **row** is one text of one government **order**. An order can have several rows, at most one in a language. A row has:

- `id`, `order`, `scheme`, `lang`, and `score`, the search's points (larger is better);
- `districts`: a list; an **empty** list means the whole state;
- `start` and `end`: the first and the **last** day on which it holds. An `end` of `null` (`None`) means that it still holds.

**Write `for_caller(rows, caller, k)`.** `caller` has `scheme`, `district`, `day` and `lang`. A row is **allowed** when all of this is true:

- its scheme is the caller's, or the caller's `scheme` is `null` (not said yet);
- its `districts` is empty or holds the caller's district. If the caller's `district` is `null`, only rows for the whole state are allowed, because a wrong local rule does harm;
- the caller's `day` lies from `start` to `end`, both included.

Every order with an allowed row is shown **once**. Show its allowed row in the caller's language; if there is none, the one in `en`; if there is none either, the one whose language code comes first in the alphabet. The place of an order is decided by the **best score among its allowed rows**, whichever row is shown; with equal scores the smaller `order` comes first. Return the `id`s of the first `k` orders.

Days are written like `2026-07-10`. The program around your function reads the cases and prints your list.
