## The idea

Reminders look like a job for a calendar: "if today is due minus 3, send". That works until the first morning on which the scheduler does not run. So do not ask *is it the day?* but ***which step has been reached, and which was the last one sent?*** Then a missed morning, a second run and a failed text all come right by the same comparison.

## Step by step

**1. Days as a number.** Both dates are read as UTC midnight, so the difference is always a whole number of days.

```js
const daysAfter = (due, today) => (Date.parse(today) - Date.parse(due)) / 86_400_000;
```

**2. The latest step.** `[-3, 0, 3].findLastIndex((day) => day <= days)` gives -1, 0, 1 or 2. If it is greater than `rent.step`, there is one text to send, never two, however many mornings were missed.

**3. Note the step when the text has gone.** `sendText` throws, so the line after it is reached only on success. A stall in `failed` keeps its old step, and tomorrow's run finds it again.

**4. The amount at the moment of sending.** `left` is reduced by every event. A stall that has paid ₹1,000 of ₹2,500 must read 1500. This single line decides whether people trust the texts.

**5. The event: raw body, signature, id.** In this order. An event without a right signature must not even be parsed. The id is noted before the amount is taken off.

**6. Runs one after the other.** A run waits for texts, and a second run may start meanwhile. A promise that holds the last run is enough of a queue for one process.

## Common mistakes

- `days === -3 || days === 0 || days === 3`: one missed morning, one reminder lost for ever.
- To send all steps that are open. A stallholder who gets three texts in a minute calls the office.
- One `try` around the whole loop: a wrong phone number for stall 7, and stalls 8 to 400 hear nothing.

## What to say at the end

With two processes the queue in memory is not enough: the step would have to be claimed in the database. And I would ask the customer from which hour a text may go out. A run at 5 in the morning is right for the code and wrong for the people.

[[code-tabs]]
