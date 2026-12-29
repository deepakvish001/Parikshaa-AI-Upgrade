Write the class `Bag`, a local object opened inside other bags, which reports its totals when its block ends. The room's own bag is `office`.

It has `Bag(const string& name, Bag* parent)` (`parent` is `nullptr` for `office`), `void put(long long grams)` for one letter, and a destructor.

- The constructor prints `+ name d`, where `d` is the depth: `0` for `office`, else one more than the parent.
- The destructor prints `- name letters grams open`: the letters and total weight in this bag, **including all bags that were inside it**, and the number of bags still open after this one closes. Then its letters and weight go into its parent.

Commands: `open name` and `safe name` open a bag inside the current one, `put w` adds a letter, `close` ends the current block, `alarm` throws. The exception closes every bag up to **and including** the nearest `safe` bag, and the rest of that bag's commands are skipped. With no safe bag around, the day ends and all close. Bags still open at the end close too.
