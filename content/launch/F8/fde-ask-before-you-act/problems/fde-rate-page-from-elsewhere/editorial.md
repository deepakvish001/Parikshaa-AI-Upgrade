## Problem

**Fetch a page only when it, and every page on the way to it, is on the list.**

```text
Input
2
{"rules": [{"host": "rates.mandi.example", "path": "/daily"}], "url": "https://rates.mandi.example.free-page.example/daily", "pages": {}}
{"rules": [{"host": "rates.mandi.example", "path": "/daily"}, {"host": "*.mandi.example", "path": "/open"}], "url": "https://Rates.mandi.example/daily/dal", "pages": {"https://Rates.mandi.example/daily/dal": {"status": 302, "to": "/open/dal"}, "https://Rates.mandi.example/open/dal": {"status": 200}}}

Output
{"answer": {"blocked": "https://rates.mandi.example.free-page.example/daily", "ok": false}, "fetched": []}
{"answer": {"ok": true, "status": 200, "url": "https://Rates.mandi.example/open/dal"}, "fetched": ["https://Rates.mandi.example/daily/dal", "https://Rates.mandi.example/open/dal"]}
```

The false page only begins with the right name and is not fetched. In case 2 both addresses are on the list, so the walk goes on to the last page.

## Understand The Problem

- The host is compared as a whole, or from a dot on.
- The path is compared after decoding, and at a slash.
- An address that a page gives you is as strange as any other.

> **Note:** A real client must also switch off the redirects that its library follows by itself, and look at the network address behind the name.

## Coming Up With The Solution

### Example 1: a guest list at a gate: "Sharma" does not let in "Sharma and friends"

Rule `/open` at `*.mandi.example`. `pune.mandi.example/open/oil` fits: fetch. It sends you to `/openers`: same host, but no slash after `/open`. Blocked, after one fetch.

**Why this example?** One redirect inside the right host is enough to leave the allowed part.

### Brute force

Cut the address by hand into scheme, host and path, and compare the host and the path as lists of parts. It works, but a parser written at night is a risk of its own.

### Optimal

Look at the raw characters, then `urlsplit`. Test scheme, port and `@`. Bring host and path into one form, then try the rules. Put all this into one helper and call it at the top of a loop of six fetches.

## Writing The Solution

Read the input, call `open_page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k * r) per case and the extra space is O(1).

Common mistake: `url.startswith("https://rates.mandi.example")`. The real host may go on after these letters.

**Compare parts, not texts, and ask again at every door.**
