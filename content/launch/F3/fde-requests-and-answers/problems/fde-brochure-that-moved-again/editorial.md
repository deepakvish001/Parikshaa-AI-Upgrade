## Problem

**Follow "go there" answers to the file, give up in time, and show the key only to the host it belongs to.**

```text
Input
1
{"url": "https://sales.builder.example/b/green.pdf", "limit": 5, "pages": {"https://sales.builder.example/b/green.pdf": {"status": 301, "location": "/files/green.pdf"}, "https://sales.builder.example/files/green.pdf": {"status": 200}}}

Output
{"calls": [["https://sales.builder.example/b/green.pdf", true], ["https://sales.builder.example/files/green.pdf", true]], "result": "done", "status": 200, "url": "https://sales.builder.example/files/green.pdf"}
```

One redirect leads to another path on the same host, and the second call brings a 200.

## Understand The Problem

- `limit` counts redirects, so there can be `limit + 1` calls.
- A relative location belongs to the address that sent it.
- `http` and `https` of one host are two places, because the first can be read on the way.

> **Note:** Many HTTP libraries do all this, and most drop the key at another host. Read what yours does before you write your own, and before you trust it.

## Coming Up With The Solution

### Example 1: a file that comes home

Limit 2. Call the builder's `/a` with the key: 302 to the hired server's `/x`. Call that without a key: 302 back to the builder's `/c`. It is new, and one redirect is followed, so call it with the key: 200, done.

**Why this example?** It uses the limit exactly and shows that the key depends on the address and not on the history.

### Brute force

Write down the full chain first and cut it afterwards. That is good on paper, but a real program would have made calls beyond the limit.

### Optimal

Keep the list of called addresses. In each round decide about the key, call, add the address, then test: end status, no location, been there, limit used up. The length of the list minus one is the number of redirects followed.

## Writing The Solution

Read the input, call `fetch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) calls for r redirects and the extra space is O(r).

Common mistake: Setting the headers once, before the loop. Then every host on the way gets the portal's key, and nobody notices, because all brochures arrive.

**A redirect is their wish, not an order: check it before you follow it.**
