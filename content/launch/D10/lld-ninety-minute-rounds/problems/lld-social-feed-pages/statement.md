**Write the class `Network`**, where members follow each other, post, hide posts and read their feed page by page.

Three small types are given. `Post` has `id`, `author` and `text`. `Page` has `items`, a list of post numbers, and `next`. The interface `Filter` has `allows(post)`; the program brings its own filters.

`Network()` starts empty. These return true, or false when refused, and then nothing changes. An unknown member or a post that does not exist is always refused.

- `join(name)`: refused if the name is in use.
- `follow(name, other)`: refused for oneself, if already following, or if either of the two has blocked the other. `unfollow(name, other)`: refused if not following.
- `block(name, other)`: refused for oneself or if already blocked by `name`. Both stop following each other. `unblock(name, other)`: refused if `name` has not blocked `other`; the old follows do not come back.
- `editPost(name, id, text)`, `deletePost(name, id)`: only for the author.
- `hide(name, id)`: this post is never shown to `name` again. Refused if it is hidden already.
- `addFilter(name, filter)`: from now on `name` sees only posts that **all** of their filters allow.

`post(name, text)` returns the number of the new post: 1, 2, 3 and so on, or `0` for an unknown member. A number is never used twice, also not after a delete.

**The feed** of a member holds their own posts and those of everyone they follow **at this moment**, without the hidden ones and those a filter does not allow. The filters look at the text as it is now. Newest means the highest number.

- `page(name, before, size)` returns a `Page`: the newest `size` posts of the feed with a number below `before`, newest first; `before = 0` means from the top. `before` need not be a post that exists or is in the feed. `next` is the last number on the page if the feed has more posts below it, otherwise `0`.
- `newer(name, after)` returns how many posts of the feed have a number above `after`.

For an unknown member the page is empty with `next` 0, and `newer` is 0.

In Python: `edit_post`, `delete_post`, `add_filter`.
