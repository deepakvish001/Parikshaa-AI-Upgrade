Bada model parts se bana hota hai, aur ek part ke andar aur parts ho sakte hain. Starter do chhoti classes deta hai:

- `Sheet` model ke andar ka ek array hai. Yahan uske paas sirf `shape` hai, ek tuple. Shape `()` matlab ek akela number.
- `Part` ke paas `frozen` (`True` ya `False`) hai aur teen dicts, naam se cheez tak, usi order mein jisme wo jodi gayi: `weights` (naam se `Sheet`: wo numbers jo training badalti hai), `notes` (naam se `Sheet`: wo numbers jo part sirf yaad rakhta hai, jaise running mean) aur `inner` (naam se `Part`).

Ek part mein walk aise chalti hai: pehle uske apne weights, phir apne notes, phir ek-ek karke har inner part, uske andar ki har cheez ke saath. Kisi cheez ka poora naam raaste ke naamon ko dots se jodta hai, jaise `encoder.first.bias`. Root ka apna koi naam nahi hai.

**Wahi object** kai jagah latak sakta hai: ek `Sheet` do naamon se, ya ek `Part` do parts ke andar. Tab wo numbers ka ek hi set hai, do nahi. Ek jaisi shape wali do alag sheets phir bhi do sheets hain.

**`take_stock(root)` likho.** Ye teen cheezein return karta hai:

1. pairs `(name, count)` ki list: har **weight sheet ek baar**, us pehle poore naam se jo walk mein milta hai, saath mein uski values ki ginti, walk ke order mein;
2. kitni values **learning** hain. Frozen part apne andar ka har weight freeze karta hai, kitni bhi gehraai par. Jo sheet kai jagah latki hai, wo frozen hai agar uski kam se kam ek jagah frozen hai;
3. saved file ke poore naamon ki list: har weight aur har note ka **har** poora naam, walk ke order mein. Shared sheet apne har naam se aati hai.
