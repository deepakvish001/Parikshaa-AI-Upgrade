## The idea

"Nothing found" and "could not look" feel alike in code: both end in an empty list. For the clerk they are opposites. So give each system **three** states, known, never seen and failed, and do not reduce them to two before you have decided what to answer.

## Step by step

**1. One function that returns a state.** It never throws, so `Promise.all` can wait for both sides together, and one bad side does not hide the other:

```js
if (answer.status === 404) return { state: "never seen", rows: [] };
```

The `404` is read before everything else that is not `200`, because it is an answer and not a failure.

**2. Decide over the pair.** Nine combinations sound like many, but three questions are enough. Is one side known? Then there is a page. If not, did one fail? Then we cannot say. If not, both have never seen him, and `404` is true.

The bad one is "never seen" with "failed": booking does not know Mr Solanki, billing is down. A `404` would claim something about billing that nobody has checked.

**3. The sum is a claim too.** A reader sees `48000` and believes it. `null` cannot be misread, and `missing` says why it is there.

**4. Sort by moment, not by letters.** `18:05+05:30` is 12:35 in UTC, so it comes before `13:40Z`. As text, `13:40` would come first. `Date.parse` understands both forms.

## Common mistakes

- `catch { return []; }`: Sunday's fault in one line.
- `if (tickets.status === 404) return 404`, before anyone has looked at billing. Some visitors only drink tea.
- `Promise.all` over calls that can throw: the page is as weak as the weaker system.

## What to tell the customer

"If a side is missing, the page says which. Then the clerk writes down the number and calls back, instead of telling a guest that he bought nothing."

## The whole solution

[[code-tabs]]
