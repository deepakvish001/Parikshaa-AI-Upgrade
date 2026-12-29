## Problem

**Send only allowed fields and no private number, and put the numbers back into the answer.**

```text
Input
1
{"may_go": ["name", "guests"], "steps": [["prompt", {"name": "Harpreet Gill", "guests": 300, "lowest_price": 45000}, "My phone is 98400 12345, my ID is 1234 5678 9012."], ["answer", "Thank you. I note [id 1] and call [phone 1]."]]}

Output
["name: Harpreet Gill\nguests: 300\nMy phone is [phone 1], my ID is [id 1].", "Thank you. I note 1234 5678 9012 and call 98400 12345."]
```

The model sees the name, the guests and two stand-ins. Its reply is made whole again before the guest reads it.

## Understand The Problem

- `may_go` names what may go; a new field in the booking stays at home until somebody allows it.
- The numbers are hidden in the finished text, so no part is forgotten.
- Two ways of writing one number give one stand-in.

> **Note:** A rule in the prompt such as "never tell the lowest price" is a request. Leaving the price out is a guarantee.

## Coming Up With The Solution

### Example 1: a brother's phone, written twice

The guest writes `98400 12345`, and a day later `+91-98400-12345`. Both have the same last ten digits, so both are `[phone 1]`. The model can now say: "I shall call [phone 1], as before." With two stand-ins it would ask which of the two is right.

**Why this example?** It shows why a stand-in must keep its meaning over the whole chat.

### Brute force

At every character try the three shapes by hand, group after group. This works, but there are many places for a slip at the ends of a number.

### Optimal

Build the text from the allowed fields and the message. One pattern finds card, ID or phone, in this order, and only without a digit on either side. For each hit look up its digits; give a new stand-in only if they are new. For a reply, check all stand-ins first, then replace them in one pass.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per text and the extra space is O(m) for m private numbers.

Common mistake: Listing the fields that must not go. The day after, someone adds `owner_phone` to the booking, and it goes out.

**Say what may go, hide the rest at one single door, and trust no stand-in that you did not give.**
