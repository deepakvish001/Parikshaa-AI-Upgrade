## Problem

**Keep feeds in which small accounts write to their followers and big ones are read when needed, and give them out page by page.**

```text
Input               Output
13                  post 1 0
2                   post 2 1
follow asha board   post 3 0
follow ravi board   post 4 1
follow asha meena   asha: 4 3 2
post board 1        asha: 1
post meena 2        ravi: 3 1
post board 3        delete 3 yes
post meena 4
page asha 0 3
page asha 2 3
follow ravi meena
page ravi 0 5
delete 3
```

`asha` has 2 and 4 in her own list and takes 1 and 3 from the list of `board`. Merged from the newest that is 4, 3, 2, and then 1 on the next page.

## Understand The Problem

- The number of followers decides at the moment of the post, and only then.
- A maker can have posts of both kinds, pushed on a quiet day and kept on a busy one.
- Seeing is decided at reading, by who is followed now and what is deleted.

> **Note:** The larger id is the newer post, so no times are needed.

## Coming Up With The Solution

### Example 1: a maker who shrinks

Let `limit` be 2. `x` and `y` follow `m`, and post 10 is kept. `y` leaves, and post 11 is pushed to `x`. `x` sees 11, 10. Now `y` follows again and sees only 10.

**Why this example?** `y` was away when 11 was pushed, but a kept post waits for whoever comes.

### Brute force

Keep all posts with the crowd of their moment and test each one for every page. With 3000 lines that is thousands of tests a page, most of them for posts of strangers.

### Optimal

Give each person a list of pushed ids and each maker a list of kept ids; both grow in order. A page merges the person's list with those of the makers followed now, from the newest down. Each id is checked against one table, id to maker, from which deleted posts are removed. The merge stops as soon as the page is full. A deletion is one step, no matter how many lists hold the id.

## Writing The Solution

Make one `Feed`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(followers) per pushed post, O(m + r log m) per page with m makers followed and r ids read and the extra space is O(entries in all lists).

Common mistake: Cutting the page first and filtering after. It looks right until a few sold sarees stand at the top; then the page is short or empty, and the app believes that the feed has ended.

**Write ids early, decide at reading what may be seen.**
