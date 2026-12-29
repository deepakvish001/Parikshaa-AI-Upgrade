## Problem

**Check a wiring for missing parts, circles and captives, and start only a sound one.**

```text
Input                        Output
8                            yes
put page request 2 user db   yes
put user request 0           missing:page:db
check                        no
start                        yes
put db single 0              yes
start                        page#3(user#2,db#1)
serve page                   page#5(user#4,db#1)
serve page
```

The page needs db, which nobody put, so the first start is refused. The second start makes db 1. The two serves make users 2 and 4 and pages 3 and 5.

## Understand The Problem

- The needs are a list of names. They can be read without running any maker.
- A fresh part lives as long as its holder. So it hands its request parts on to a single holder.
- A single part that holds another single part is fine; only the inner one is the captive's holder.

> **Note:** A captive part is dangerous because nothing crashes: the first customer's data is just kept for everybody.

## Coming Up With The Solution

### Example 1: a menu that needs a cart

The menu is single and needs a fresh card, and the card needs a cart of the request. The check says `captive:menu:cart`. With a request menu the check is empty.

**Why this example?** The direct needs of the menu look harmless, and the mistake shows only one step further.

### Brute force

Make parts when they are asked for. A missing part shows at the first customer, a circle runs without end, and a captive part shows other people's data for weeks.

### Optimal

Write one walk that collects what a part reaches. Without a limit it gives the circles: two parts that reach each other. Going on only through `fresh`, it gives the captives. One function makes parts, with one map for the container and one for each request.

```text
   Container  o------------->  Rule (one for each name)
   put                         lifetime, needs, maker
   check  -- reads only lifetimes and needs
   start  -- check is empty: makes the single parts, keeps them
   serve  -- a map for this request
                |
                v
         maker(list of finished parts) -> Part
```

## Writing The Solution

Make one `Container`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · e) for a check, with n parts and e needs and the extra space is O(n + e).

Common mistake: Reporting a part as in a circle because its walk ends in one. It may only need a part of the circle and can be all right itself.

**Describe the wiring as data, and it can be checked before it runs.**
