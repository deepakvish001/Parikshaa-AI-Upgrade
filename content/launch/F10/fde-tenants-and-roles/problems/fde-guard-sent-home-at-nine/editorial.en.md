## The idea

A signed pass proves that **we wrote it**, not that it is still true. The person's id does not change in twelve hours; the role may change in the next minute. So the pass carries only what stays, and what may change is asked at each request.

## Step by step

**1. The role comes from the store.** `who` verifies the pass, looks up the person and puts *that* on `req.person`. All of `only(...)` works as before, now with today's role. One look by id at each request is cheap; an open gate book is not.

**2. The round.** Ravi is taken back in January, and his role is good again. Then the phone he lost in December would work too. So each person has a `round`, and each pass says in which round it was given out:

```js
if (!person || person.role === "none" || pass.round !== (person.round ?? 0)) { /* 401 */ }
```

One number ends all passes of a person at once, and we need no list of them.

**3. Only sending home raises it.** Meena becomes a supervisor in the middle of her shift. She must not stand at the gate with a sign-in page.

**4. Kept with the person.** In a variable the round would be 0 again after a restart, and every dead pass alive.

## Common mistakes

- **Shorter passes.** Fifteen minutes in place of twelve hours only makes the hole smaller, and guards sign in all day.
- **Comparing times**, "given out before he was sent home". A JWT counts in whole seconds: whoever signs in within the same second is on the wrong side.
- **Remembering the person for a minute** to save a look-up. That is a minute with the visitors' list.

## At the customer

They will ask: "How fast is he out?" You can say "at the next tap" and show it: two phones, one change, one tap.

[[code-tabs]]
