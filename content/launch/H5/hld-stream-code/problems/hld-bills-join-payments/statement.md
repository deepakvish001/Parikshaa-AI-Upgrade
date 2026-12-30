**Write a class `Matcher` that pairs the bills of a sweet shop with phone payments while both keep coming in, and keeps no event in memory longer than needed.**

The program makes one `Matcher(before, after, late)`. Events come one by one, not in order of their times, which are whole seconds. A customer may pay a little before the bill is printed, or some time after it.

- **Pair:** a bill and a payment form a pair when they have the same phone number and `bill time - before ≤ payment time ≤ bill time + after`. One bill may be in many pairs, and so may one payment.
- **Mark:** the largest time of all events so far, bills and payments together, minus `late`. An event that arrives with a time smaller than the mark at that moment is refused. Any other event is accepted, also the very first, and may raise the mark.

Write two methods:

- `add(kind, time, phone, name)` takes one event; `kind` is `"bill"` or `"pay"`. For a refused event return `None` and change nothing. Otherwise return the list of names of all accepted events that came earlier and form a pair with this one, sorted by their time, equal times in order of arrival. `[]` if there are none.
- `held()` returns how many accepted events you still have in memory. After each `add` you must have forgotten exactly the events that can form no new pair any more: whatever phone number they have, no event with a time equal to or larger than the present mark could pair with them. Keep all others, also those already paired.

**In Java, C++ and JavaScript.**

- For a refused event `add` returns `null` in Java and JavaScript and `nullopt` in C++, not an empty list.
- `kind` is a string, `"bill"` or `"pay"`, in every language. `phone` is a string too.
