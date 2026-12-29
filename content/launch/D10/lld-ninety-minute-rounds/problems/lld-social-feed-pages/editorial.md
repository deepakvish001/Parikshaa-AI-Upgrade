## Problem

**Show each member the right posts at this moment, page by page.**

```text
Input              Output
10                 yes
join asha          yes
join ravi          yes
follow asha ravi   1
post ravi rain     2
post asha tea      3
post ravi match    3 2 next 2
page asha 0 2      1 next 0
page asha 2 2      yes
hide asha 1        - next 0
page asha 2 2
```

The feed is 3, 2, 1. A page of two ends at 2 with one more below, so `next` is 2. After post 1 is hidden, nothing is below 2.

## Understand The Problem

- Follows, blocks, hidden numbers and filters are choices of one member, so they live in `Member`.
- A post exists once. Nobody has a copy, so an edit or a delete is seen by all.
- `before` is only a number to stay under. It may belong to a post that is gone.

> **Note:** `sees` is the one place with the rule; `page` and `newer` only count and cut.

## Coming Up With The Solution

### Example 1: a class group

Neel follows Tara, who has posts 1, 4 and 6. He reads one post at a time: 6, then below 6 he gets 4. Now Tara deletes 4 and posts 7. Below 4 he gets 1 and `next` is 0. Nothing came twice.

**Why this example?** The place he had reached was a number, so changes above and at it did no harm.

### Brute force

Give every member a ready list and push each post into it. Reading is quick, but follow, unfollow, block, edit, delete and each new filter must repair many lists, and every new rule adds one more repair.

### Optimal

Keep the posts in one map and the choices in `Member`. At reading, walk from the highest number down and keep what `sees` lets through. Filter first and cut the page afterwards; one post more than `size` tells whether there is a next page. A new kind of filter is a new class and changes nothing here.

```text
   Network ----------------> Post
     |  join, follow   0..*  id, author, text
     |  post, page                 ^
     |  newer                      | looks at
     v 0..*                        |
   Member -----------------> «interface» Filter
   sees(post)          0..*  allows(post)
   follows, blocked            ^        ^
   hidden                      |        |
                            NoWord   NoAuthor (the program's)
```

## Writing The Solution

Make one `Network`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(posts) for a page and the extra space is O(members + posts).

Common mistake: Cutting ten posts first and then dropping the hidden ones. The reader gets a page of three, or an empty one with more behind it.

**Keep one copy of the facts and let one rule decide what each person sees.**
