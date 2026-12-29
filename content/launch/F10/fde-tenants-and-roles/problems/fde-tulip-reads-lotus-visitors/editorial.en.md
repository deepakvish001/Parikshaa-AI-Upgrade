## The idea

Several customers in one table is normal; each customer is then called a **tenant**. It is safe only while every single question to the table says whose rows it means. A rule that five places must remember is forgotten in the sixth, so we give the rule **one door** and let all routes go through it.

## Step by step

**1. The door.**

```js
function mine(req, test = () => true) {
  return find((v) => v.society === req.person.society && test(v));
}
```

`test(v)` is called on its own, so an `||` inside it stays inside. Written in one line, `society && name || vehicle` means `(society && name) || vehicle`: every vehicle of every society fits. The same mistake waits in SQL, with `AND` and `OR`.

**2. Lists, search, flat, count.** They all call `mine` in place of `find`. The count matters too: a number tells how busy the neighbour is.

**3. The slip.** The next number is how many visits *this* society has, plus one. With one row of numbers for all, Lotus Park's slips would jump from 2 to 7, and the office would ask where the others are.

**4. The new visit.** `society` comes from the sign-in, never from the request. `...req.body` is out: with it, a caller may also set `slip` or `outAt`.

## Common mistakes

- **Repairing the search from the report** and leaving the flat's route: `A-101` is there in every society.
- **Taking the society from the address**, as in `?society=lotus`. Then a guess is enough.

## At the customer

Search the whole code for the table's name. Each hit that does not go through the door is a report that has not come in yet.

[[code-tabs]]
