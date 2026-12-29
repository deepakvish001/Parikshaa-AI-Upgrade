## The idea

An error is a message to somebody. Billing's message `RC 17` is written for billing's own programmers. The adapter's work is to ask of each error: **who can do something about it?** Sunita can refuse a used voucher, so she gets a clear `409`. She can wait when billing is busy, so she gets `503` and a time. She can do nothing about a terminal that was never registered, so she gets one calm sentence and a number to read out on the phone, and *we* get the details.

## Step by step

**1. Decide first whether there is an answer at all.** The status, reading the body and the JSON all come before `RC`. Reading the text first keeps the notice page for the log:

```js
const text = await answer.text();
if (answer.status !== 200) throw new Error(`status ${answer.status}: ${text}`);
return JSON.parse(text);
```

A `500` that carries `"RC": "00"` is not a success. When the outside and the inside do not agree, do not hand out a snack.

**2. A closed table with a `default`.** Only codes that we understand get an answer of their own. All others, also those that billing will invent next month, end as `502`.

**3. Why `40` is not `401`.** `401` says to the counter: *you* are not logged in. The counter's program would send Sunita to the login page, again and again. The key that is refused is ours, so to the counter it is simply a failure behind us.

**4. One number in two places.** `ref` stands in the answer and in the log line. Sunita reads out the first part, the help desk finds the terminal in seconds, and no mobile number was ever on the screen.

## Common mistakes

- Trusting the `200` and reading `AMT` from an answer that has none.
- `{"error": said.MSG}`: quick, and it shows a stranger's phone number.
- A `ref` that is made but never written into the log.

## The whole solution

[[code-tabs]]
