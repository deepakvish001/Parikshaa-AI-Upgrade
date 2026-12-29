## Problem

**Copy a request for the log so that support can still work with it and nobody can read a key or a buyer from it.**

```text
Input
1
{"method": "POST", "url": "https://sales.builder.example/enquiries?project=GRN&phone=9820011111", "headers": [["Authorization", "Bearer drawer-7"], ["X-Request-Id", "pune-71"]], "body": "{\"name\": \"Asha\", \"phone\": \"9820011111\", \"unit\": \"A-704\"}"}

Output
{"body": {"name": "***", "phone": "***", "unit": "A-704"}, "headers": [["Authorization", "Bearer ***"], ["X-Request-Id", "pune-71"]], "method": "POST", "url": "https://sales.builder.example/enquiries?project=GRN&phone=***"}
```

The phone number stood in the URL and in the body, and the key in a header. All three are masked, and the flat and the request number stay.

## Understand The Problem

- A masked value is not a missing one: `***` says "something was sent", `null` says "nothing was".
- Field names are compared whole, so `project_name` stays readable.
- A body that cannot be opened cannot be cleaned, so only its size is logged.

> **Note:** The safest value is the one that is never logged. Keep the list of private names in one place, and let the customer read it.

## Coming Up With The Solution

### Example 1: a remark in a visit

The body is `[{"remark": "9820011111 or 98200", "Token": "x"}]`. The list holds an object. `Token` is private in any case: `***`. The remark has one run of 10 digits and one of 5: `*** or 98200`.

**Why this example?** It has a list, another case, and two numbers of which only one is long enough.

### Brute force

Visit every place of the body with your own stack and read texts sign by sign. It needs no recursion, but it is longer and changes the value while it walks.

### Optimal

Clean three parts apart. Headers and URL pieces are decided by a small name. For the body, a helper returns a new value for a dict, a list or a text, and calls itself for what lies inside. Private fields are masked before the helper looks into them.

## Writing The Solution

Read the input, call `safe_copy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Masking the known fields of the outer object only. The first nested buyer, or the first remark with a phone number, is then in the log for years.

**Mask by place and by pattern, because people do not always use the right field.**
