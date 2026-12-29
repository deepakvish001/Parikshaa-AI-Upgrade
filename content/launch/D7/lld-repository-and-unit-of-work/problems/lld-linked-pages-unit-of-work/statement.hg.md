**`UnitOfWork` class likho**, jo school handbook ke pages ke badlaav jama karti hai aur har page ko database mein zyada se zyada ek baar likhti hai, aise kram mein ki koi link kabhi na toote.

`Page` class di hui hai: `id`, `parent` (us page ki id jiske neeche ye hai, ya `-`) aur `title`, jo badal sakta hai. Program ke paas har id ka ek hi object hai. `Database` interface mein `insert(page)`, `update(page)` aur `remove(page)` hain; database program deta hai.

`UnitOfWork(database)` khaali shuru hoti hai. Ek page new, changed ya removed ki tarah intezaar mein hota hai, ya intezaar mein hota hi nahi.

- `registerNew(page)`: jo page intezaar mein nahi, wo ab new hai; true deta hai. Intezaar wala page: false, kuch nahi badalta.
- `registerChanged(page)`: jo page intezaar mein nahi, wo ab changed hai. New ya changed page jo hai wahi rehta hai. Dono mein true. Removed page: false.
- `registerRemoved(page)`: **new** page bas intezaar se hat jaata hai, kyunki database ne use kabhi dekha hi nahi. Changed page ya jo intezaar mein nahi, wo ab removed hai. Sab mein true. Jo page pehle se removed hai: false.
- `rollback()`: ab koi page intezaar mein nahi, kuch nahi likha jaata.
- `commit()`: sab kuch likhta hai, writes ki ginti deta hai, aur phir koi page intezaar mein nahi.

**`commit()` se pehle database tak kuch nahi pahunchta**, aur har write us pal ka title dikhata hai.

**`commit()` ka kram:**

1. Insert. New pages ko us kram mein lo jisme wo new bane. Page likhne se pehle uska parent likha jaata hai, agar wo bhi new hai aur abhi likha nahi gaya; parent ke parent par bhi yahi baat hai.
2. Update, us kram mein jisme pages changed bane.
3. Remove. Removed pages ko us kram mein lo jisme wo removed bane. Page hatane se pehle seedhe uske neeche wale removed pages hataye jaate hain, usi kram mein; unke neeche walon par bhi yahi baat hai.

Python mein methods `register_new`, `register_changed` aur `register_removed` hain.
