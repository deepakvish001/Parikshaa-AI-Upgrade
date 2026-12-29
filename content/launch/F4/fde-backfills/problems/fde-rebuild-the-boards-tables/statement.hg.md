**`plan(jobs, loaded, last)` likho**: raw tables phir se load hone ke baad batao ki kaunse jobs kin mahinon ke liye dobara chalne hain, aur kis kram mein.

Ek bijli board readings se use, use se bills, aur bills se arrears banata hai. Naye load ke baad IT cell ne saare jobs ek saath start kar diye, aur ek report mein purani aur nayi tables mil gayin.

Har job ek table banata hai, ek baar mein ek mahina. Job ek dict hai:

- `makes`: uski table ka naam, jo job ka bhi naam hai;
- `reads`: `{"table": …, "ago": …}` ki list. Mahina `m` banane ke liye job us table ka mahina `m` minus `ago` mahine padhta hai; `ago` 0 matlab wahi mahina. Job apni hi table ka pichhla mahina bhi padh sakta hai.

`loaded` raw table ke naam se un mahinon tak jaata hai jo phir se load hue. Raw table koi job nahi banata.

Ek **run** matlab ek job, ek mahine ke liye, mahina `last` tak.

- Run dobara karna hai agar uska padha koi table-mahina phir se load hua hai, ya aise run se banta hai jo dobara karna hai.
- Wo tab start ho sakta hai jab wo saare runs khatam ho chuke hon jinse wo padhta hai **aur jo dobara karne hain**.
- Isliye runs ki **waves** banti hain: wave 1 mein har wo run jo turant start ho sakta hai, wave 2 mein har wo jo wave 1 khatam hone par start ho sakta hai, aur aise hi aage.

**Ek pair return karo**, list ke andar runs ka kram koi bhi:

- waves ki list, har wave `(month, job)` ki list;
- un runs ki list jo kabhi start nahi ho sakte, kyunki wo khud ka hi intezaar karte hain, seedhe ya doosron ke zariye.

Diya hua `add_months("2025-11", 3)` hai `"2026-02"`; `add_months(month, n)` mein `n` negative bhi ho sakta hai. Mahine `<` se compare ho sakte hain.
