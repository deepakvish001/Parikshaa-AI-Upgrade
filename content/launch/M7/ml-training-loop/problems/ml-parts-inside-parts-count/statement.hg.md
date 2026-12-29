Nested model ka har weight ek baar list karo, train hone wali values gino, aur saved file ke names list karo.

Starter do classes deta hai:

- `Sheet` ek array hai; yahan usme sirf `shape` tuple hai. Shape `()` ek akela number hai.
- `Part` mein `frozen` (`True` ya `False`) aur teen dicts hain, jodne ke order mein: `weights` (name se `Sheet`, training badalti hai), `notes` (name se `Sheet`, sirf yaad rakhe jaate hain, jaise running mean) aur `inner` (name se `Part`).

**Walk ka order:** part ke apne weights, phir uske apne notes, phir har inner part baari se, uske andar ki har cheez ke saath. Full name raaste ke names ko dots se jodta hai, jaise `encoder.first.bias`. Root ka koi name nahi.

**Ek hi object** kai jagah latak sakta hai (ek `Sheet` do names se, ya ek `Part` do parts ke andar). Tab wo numbers ka ek hi set hai. Same shape ki do alag sheets phir bhi do hain.

**`take_stock(root)` likho.** Ye teen cheezein return karta hai:

1. `(name, count)` pairs ki list: har **weight sheet ek baar**, walk mein milne wale pehle full name se, uski values ki ginti ke saath, walk order mein;
2. kitni values **seekh rahi** hain. Frozen part apne andar ka har weight freeze karta hai, kisi bhi depth par. Kai jagah wali sheet frozen hai agar kam se kam ek jagah frozen ho;
3. saved file ke full names ki list: har weight aur note ka **har** full name, walk order mein. Shared sheet apne har name se aati hai.
