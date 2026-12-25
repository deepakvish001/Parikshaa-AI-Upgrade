In a sorting room, bags are opened inside other bags. The room's own bag is `office`. A bag is a local object, so it closes when its block ends.

**Write the class `Bag`** with `Bag(const string& name, Bag* parent)` (`parent` is `nullptr` for `office`), `void put(long long grams)` for one letter, and a destructor.

- The constructor prints `+ name d` where `d` is the depth: `0` for `office`, one more than the parent otherwise.
- The destructor prints `- name letters grams open`: the letters and the total weight in this bag, **including all bags that were inside it**, and the number of bags still open after this one closes. Then its letters and weight go into its parent.

The program makes the bags from these commands: `open name` and `safe name` open a bag inside the current one, `put w` puts a letter in the current bag, `close` ends the current block, and `alarm` throws an exception. The exception closes every bag up to **and including** the nearest `safe` bag; the rest of that safe bag's commands are skipped. With no safe bag around, the day ends and all bags close. Bags still open when the commands end close too.
