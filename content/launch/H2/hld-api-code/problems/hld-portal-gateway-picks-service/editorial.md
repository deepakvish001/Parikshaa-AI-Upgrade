## Problem

**Find the route whose prefix covers most parts of the path, and only then look at the method.**

```text
Input                             Output
10                                to powerdesk
route /bill GET,POST powerdesk    404
route /land GET,DELETE revenue    to revenue
route /land/records GET patwari   to tehsil
route /land/records/ PUT tehsil   405 GET PUT
ask GET /bill/pay                 405 DELETE GET
ask GET /billing
ask GET /land/map
ask PUT /land/records/17
ask DELETE /land/records/17
ask POST /land/
```

`DELETE /land/records/17` is covered by `/land` and by `/land/records`. The second has more parts, so it decides, and it knows only GET and PUT.

## Understand The Problem

- `404` says that nobody here knows this path. `405` says that the path is right and the method is wrong, and it names the right ones.
- Parts are compared whole, so an office with a longer name is never caught by a shorter one.
- Reading and writing of one path may live in two services: that is one prefix with two routes.

> **Note:** The order of the lines in the routing table means nothing. Only the length of the prefix does.

## Coming Up With The Solution

### Example 1: a refusal that must stand

`/ration` lists GET and POST for the service `food`; `/ration/audit` lists GET for `audit`. `POST /ration/audit/5` comes. Three parts: not in the table. Two parts, `ration` and `audit`: found. POST is not listed, so the answer is `405 GET`.

**Why this example?** Falling back would hand the request to `food`, which knows nothing of audits and might create a wrong record.

### Brute force

Look at every route for every request. With 1000 routes and 1000 requests that is a million comparisons, and each new office makes all requests slower.

### Optimal

Cut the prefix into parts and use them as the key of a dictionary; under it, keep a small table from method to service. For a request, look up all its parts, then one less, down to 0. The first hit is the longest prefix. At most 13 lookups are needed, for any number of routes.

## Writing The Solution

Make one `Gateway`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p²) per request for p parts and the extra space is O(r).

Common mistake: Asking whether the path starts with the text of the prefix. It works until the day an office named `billing` opens beside `bill`, and then its citizens land at the wrong desk.

**Path first, in whole parts and the longest wins; method second; and each refusal says which of the two went wrong.**
