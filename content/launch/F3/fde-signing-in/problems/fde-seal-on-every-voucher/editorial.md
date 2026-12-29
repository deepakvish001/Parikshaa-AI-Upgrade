## Problem

**Send a request with a seal over its method, path, time and body.**

```text
Input
1
{"time": 1798515060, "tick": 0, "key_id": "K7", "secret": "kept-in-the-drawer", "request": {"method": "get", "path": "/v1/vouchers", "record": null}}

Output
{"body": "", "headers": {"X-Key": "K7", "X-Seal": "6ee440abaa6061f2c18cfe2d835a75e943872b4e9fe104d7e26937d37a4ac68a", "X-Time": "1798515060"}, "method": "GET", "path": "/v1/vouchers", "returned": true}
```

A request without a body gets a seal too, because its method, path and time matter as well. Anybody with the secret gets the same 64 letters for `X-Seal`, and nobody without it can.

## Understand The Problem

- `path` carries its query, so the query is sealed as well.
- `record` can be `None` and can be `{}`; these are two different requests.
- `wire.send` wants bytes, because a seal is about bytes, not about dicts.

> **Note:** The time is in the seal so that a request caught today cannot be sent again next week. The dairy refuses old ones.

## Coming Up With The Solution

### Example 1: a voucher with the party `Nāgpur`

Sealed with `json.dumps` alone, the text holds `N\u0101gpur` and spaces. A web library then sends `Nāgpur` without spaces. Both mean the same, but the dairy hashes what arrived, and the seals differ.

**Why this example?** It works in every test with plain numbers if the spaces match, and fails for the first real name.

### Brute force

Write the JSON by hand and build the HMAC from two hashes with the padded key. This shows what the library does, but nobody should ship it.

### Optimal

Make the bytes once and read the clock once. Hash these bytes, join the four lines, take the HMAC, and hand the very same bytes to `wire.send`.

## Writing The Solution

Read the input, call `send_signed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Giving the dict to the sending library after sealing a text of your own. Two writers of JSON rarely agree in every space.

**Seal bytes, and send those bytes.**
