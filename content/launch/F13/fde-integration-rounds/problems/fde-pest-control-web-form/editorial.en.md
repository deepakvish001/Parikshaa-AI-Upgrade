## The idea

A brief of one page hides three jobs: **check** what comes in, **translate** it into the other system's words, and **answer** in a way that the customer on the website can use. The good way takes ten lines. The other lines are about what the calendar may say.

## How to use the hour

**1. Read the calendar's table before writing anything.** Two notes there decide the design: the times come *in no order*, and a time can be taken between your two calls.

**2. The good way first.** Pincode → team → free times → visit. Run it and see one real booking. An interviewer would rather see one whole path than five half ones.

**3. Clean the phone once, at the door.**

```js
const phone = String(form.phone ?? "").replace(/\s/g, "").replace(/^\+91/, "");
```

After this line nobody has to think about spaces again.

**4. Sort, then split.** Times such as `"09:00"` have the same length, so sorting them as text is right, and so is `time < "12:00"`.

**5. Treat the two calls as a race.** Between `GET /free` and `POST /visits` another visitor may press the same button. The calendar's `409` is no failure. It means "ask for the next one", so the booking stands in a loop.

**6. Everything else is `502`.** One small function makes the calls and throws on any status that you did not expect. One `catch` then answers for all of them.

## Common mistakes

- Taking `free[0]`. It works with the first example you try, and gives a customer 11:30 while 09:00 is free.
- `const { free = [] } = await answer.json()` without looking at the status. A calendar that is down then looks like a full calendar, and the firm loses the customer.
- Giving up at the calendar's `409`, though three other times are free.

## What to say at the end

"If the calendar's answer to the booking is lost, we say 502 and the visit may still exist. I would ask whether the calendar can find a visit by phone and day." To name this gap yourself is worth more than one more feature.

[[code-tabs]]
