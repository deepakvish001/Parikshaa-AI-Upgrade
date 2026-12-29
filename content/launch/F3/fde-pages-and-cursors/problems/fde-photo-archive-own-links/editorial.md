## Problem

**Follow the archive's own links from the first page to the last and collect all photo numbers.**

```text
Input
1
{"start": "/photos?district=Bhind", "pages": {"/photos?district=Bhind": {"photos": [311, 320], "links": [{"rel": "self", "href": "/photos?district=Bhind"}, {"rel": "next", "href": "/photos?district=Bhind&at=q81"}]}, "/photos?district=Bhind&at=q81": {"photos": [318], "links": [{"rel": "prev", "href": "/photos?district=Bhind"}]}}}

Output
{"asked": ["/photos?district=Bhind", "/photos?district=Bhind&at=q81"], "photos": [311, 320, 318]}
```

The first page names `at=q81` as the next one. The second page has no `next`, so the loop ends after its photo 318 is added.

## Understand The Problem

- A link is found by its `rel`, not by its place in the list.
- A page without photos can still have a next page.
- `links` can be absent, and `href` can be `null`: both mean the end.

> **Note:** Addresses made by the server can change their form any day. Code that only follows them does not notice.

## Coming Up With The Solution

### Example 1: three pages in which the middle one is empty

Page A has photos 5 and 6 and links to B. B has no photos and links to C. C has photo 9 and only a `prev` link. Three calls give 5, 6 and 9.

**Why this example?** Someone who stops at the first empty page loses photo 9 and does not notice.

### Brute force

Read the links of every page first and note which one follows which; then walk along the notes. A client cannot do that, because it knows a page only after asking for it.

### Optimal

Keep the address of the page to ask for. Get it, add its photos, set the address to nothing, and look through the links for `next`. If it is there, its `href` is the new address. The loop runs as long as there is an address.

## Writing The Solution

Read the input, call `photo_numbers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) calls per case, p pages and the extra space is O(1) besides the answer.

Common mistake: Making the next address yourself, for example by adding 1 to a page number. It works until the archive skips a page or changes the form.

**The server knows the way: follow its link and add nothing.**
