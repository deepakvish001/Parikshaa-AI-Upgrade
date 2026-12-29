## The idea

A right signature proves one thing: **the writer knows this one secret**. The old code asked "does any of our secrets fit?" and then believed what the event said about itself. So Palm Court's secret opened every book. Each of our customers was as powerful as all of them together.

The question must be: does the secret of *this* society fit, and does the event speak of this society alone?

## Step by step

**1. A claim, then a proof.** `X-Pay-Society` is not signed, and a stranger may write anything there. That does no harm, for it only chooses the secret to try. If somebody writes `nandanvan`, he needs Nandanvan's secret.

**2. Two sources, one name.** After the proof we know the sender. The event's own `society` must agree. If it does not, the answer is `403`: we know who you are, and you may not do this.

**3. The secret that is not there yet.** HMAC works with an empty secret too, and everybody can work out that signature. `!secret` catches the unknown society and the unfinished one in a single line.

**4. One answer for three cases.** `404` for an unknown name would let anybody ask through a list of societies and find our customers.

## Common mistakes

- Taking the secret by `event.society` and not looking at the header. The lookup is safe, but the two names may differ and nobody notices.
- `societies[name].secret` with a plain object: an unknown name throws, and `constructor` finds something. A `Map` or `Object.hasOwn` does neither.

## What to tell the customer

"The payment of ₹90,000 was written by someone who has Palm Court's secret. We have taken it out of your book; Palm Court gets a new secret today."

## The whole solution

[[code-tabs]]
