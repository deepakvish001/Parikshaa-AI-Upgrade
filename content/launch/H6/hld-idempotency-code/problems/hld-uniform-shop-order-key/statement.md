**Write a class `Once` that stands before a school uniform shop and gives a repeated request its first answer, without making a second order.**

A parent's app puts a key on each order. When no answer comes, it sends the same order again with the same key.

The program makes one `Once(work, keep)` and calls `handle(now, sender, key, body)` for each request. `now` is in seconds and never goes back. `body` is a JSON text. `handle` returns a text.

`work(sender, body)` asks the shop for the order. It returns the shop's answer (`order 5` or `sold out`), or raises `ShopDown`; then the shop did nothing.

- **New key:** call `work` once, keep its answer and return it. `sold out` is an answer too, and is kept.
- **Kept key, same body:** return the kept answer. Do not call `work`.
- **Kept key, another body:** return `key used`. Do not call `work`; what is kept stays as it is.
- **`ShopDown`:** return `try again` and keep nothing. The key is still new.

A key belongs to its sender: the same key from another sender is another key.

An answer is kept for `keep` seconds from the request on which `work` gave it. When `keep` or more seconds have passed, the key is new again. A repeat does not make the time longer.

2 bodies are the same when they have the same fields with the same values. The order of the fields does not matter.

**In Java, C++ and JavaScript.**

- Java: the constructor is `Once(Shop shop, int keep)`, and you call the shop with `shop.work(sender, body)`.
- `ShopDown` is an exception in every language: it is thrown, not raised, and you catch it.
- To read a body: `Wish.read(body)` in Java and `readWish(body)` in C++ give a `Wish` with `item` and `count`; JavaScript has `JSON.parse(body)`.
