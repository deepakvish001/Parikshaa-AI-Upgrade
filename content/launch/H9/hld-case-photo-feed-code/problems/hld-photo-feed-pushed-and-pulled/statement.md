**Write a class `Feed` that keeps the feeds of a photo app for handloom sarees.** A small account's post is written into its followers' lists. A big account's post is written once, and readers fetch it.

The program makes one `Feed(limit)`. Names are strings, post ids are whole numbers. Every new post has a larger id than all posts before it, so a larger id means newer.

- `follow(person, maker)` and `unfollow(person, maker)`: following someone twice, or leaving someone not followed, changes nothing. Both return nothing. Nobody follows themselves or sees their own posts.
- `post(maker, pid)`: count the maker's followers at this moment.
  - **Fewer than `limit`:** the post is **pushed**. Write `pid` into the list of each follower. Return how many lists it was written into.
  - **`limit` or more:** the post is **kept**. Write `pid` only into the maker's own list. Return `0`.
- `delete(pid)`: the post is gone from all feeds from now on. Return `True`. If there never was such a post, or it is already deleted, return `False`.
- `page(person, before, size)`: return a list of post ids, newest first.

**What a person can see.** A post is in the person's feed when all three hold:

1. It was pushed to this person, or it is a kept post. A kept post can be seen also by someone who followed only later. A pushed post is never sent again: who followed later does not get it.
2. The person follows its maker **now**. After `unfollow` the maker's posts are hidden. After a new `follow` the ones pushed earlier are seen again.
3. It is not deleted.

How a post was written stays so for ever, even if the maker's number of followers changes later.

**Pages.** Only ids **smaller than** `before` count; `before = 0` means from the newest. Return the `size` newest of them. A page is shorter than `size` only when no more posts can be seen; hidden and deleted posts take no place. The app passes the last id of one page as `before` of the next.

**In Java, C++ and JavaScript.**

- In C++ `delete` is a word of the language, so this method is `remove`. In Java and JavaScript it is `delete`.
- `page` returns a `List<Integer>` in Java, a `vector<int>` in C++ and an array of numbers in JavaScript.
