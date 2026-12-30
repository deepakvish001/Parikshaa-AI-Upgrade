**Write a class `Frontier` that decides which page a crawler fetches next, without hurting any server machine and without getting lost in endless links.**

An archive copies village and school sites. Several sites may live on one machine. The program makes one `Frontier(gap, deep, limit, machine)`, where `machine` is a dict from each site to the name of its machine. Then it calls three methods. `now` is the time in seconds; it never goes back.

`add(url, priority, depth)`: a link was found. Its site is the part of `url` before the first `/`; every url has one. `depth` says how many links lead to it from a start page. Check in this order and return the first word that fits:

1. `"deep"` if `depth` is more than `deep`.
2. `"seen"` if this `url` was queued before, whatever became of it.
3. `"full"` if `limit` urls of its site have been queued so far.
4. `"queued"` otherwise. Only now does the page start to wait and count as queued.

So a url that was `"deep"` may still be queued later, when a shorter way to it is found.

`take(now)`: a worker is idle. Look at the waiting pages whose machine is **free** and return the url with the highest `priority`; among equals, the one queued first. That page is now **out**. Return `None` if there is no such page.

`done(now, url, ok)`: the fetch of a page that was out has ended.

- `ok` is true: the page is finished, and the machine's pause is `gap` again.
- `ok` is false: the machine was too busy. Its pause is doubled, but never above `8 * gap`. The page waits again, with its old priority and its old place among equals; it is not counted towards `limit` a second time.

**When is a machine free?** At the start it is free and its pause is `gap`. While one of its pages is out, it is not free. After `done` at time `now` it is free again from `now + pause` on, with the new pause.

**In Java, C++ and JavaScript.**

- `machine` is a `Map<String, String>` in Java, a `map<string, string>` in C++ and a `Map` in JavaScript. The key is a site, the value the name of its machine.
- When no page can go out, `take` returns `null` in Java and JavaScript. In C++ it returns an `optional<string>`, so `nullopt` then.
