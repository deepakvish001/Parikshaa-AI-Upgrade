## The idea

A setting for one customer has **three** answers: this, that, and "as for everyone". The third is not a value. It is the absence of one, and it has to stay an absence, in the store and in the form. Nearly every fault of such a screen comes from mixing it up with 0, with "no", or with what holds for everyone today.

## Step by step

**1. Keep the difference, work out the rest.** What holds is put together each time it is read:

```js
res.json({ ...readDefaults(), ...own, hasKey: key !== undefined });
```

If saving wrote all the rules into the fleet, the page would look the same today. Tomorrow head office changes the credit days, and the school, which never had a rule of its own, stays behind without anyone knowing why.

**2. 0 is an answer.** `own.creditDays || 30` gives the taxi fleet a month of credit. The question is whether the rule is there, not whether it is true. The same with `sms: false`.

**3. An empty field and a 0 look different** in the form, so they must differ in the code too: `Number("")` is 0. Look at the text first and turn it into a number afterwards.

**4. A select, not a tick box.** A tick box knows two states, and when it is off the form sends nothing at all. "No" and "as for everyone" could not be told apart.

**5. The key goes one way.** It is written, never shown: not in `value`, not as a hidden field, not after a mistake in another field. The page only says whether there is one. That is why an empty key field means "keep".

**6. Judge first, save once.** All fields are read before anything is written.

## Common mistakes

- `Object.assign(defaults, own)` changes the rules for everyone in memory.
- `Number("1e1")` and `Number("0x1F")` are numbers. `/^\d+$/` is what the statement says.
- The key stands in the rules for billing "because it was in the object".

## What to tell the customer

"Leave a field empty and the fleet follows head office. Write a number, 0 too, and it is theirs until you empty the field."

## The whole solution

[[code-tabs]]
