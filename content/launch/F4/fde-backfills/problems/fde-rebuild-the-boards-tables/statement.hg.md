Har mahine ek darjan jobs bijli board ki tables banate hain: readings se use, use se bills, bills se arrears. Ab April ki readings phir se load hui hain. Pichhli baar IT cell ne April ke saare jobs ek saath start kar diye, aur chairman ki report aadhi purani aur aadhi nayi tables se ban gayi.

Har job ek table banata hai, aur ek baar mein ek mahine ke liye. Job ek dict hai:

- `makes`: uski table ka naam, jo job ka naam bhi hai;
- `reads`: `{"table": …, "ago": …}` ki list. Mahina `m` banane ke liye job us table ka mahina `m` minus `ago` mahine padhta hai; `ago` 0 matlab wahi mahina. Job apni hi table ka pichhla mahina bhi padh sakta hai: May ke arrears April ke arrears se shuru hote hain.

Ek **run** matlab ek job, ek mahine ke liye. Run dobara karna hai agar uske padhe hue table-mahinon mein se koi phir se load hua hai, ya kisi aise run se banta hai jo dobara karna hai. Runs mahina `last` tak hain, uske baad nahi.

Run tab start ho sakta hai jab wo saare runs khatam ho chuke hon jinse wo padhta hai **aur jo dobara karne hain**. Isliye runs ki **waves** banti hain: wave 1 mein har wo run hai jo turant start ho sakta hai, wave 2 mein har wo jo wave 1 khatam hone par start ho sakta hai, aur aise hi aage.

**`plan(jobs, loaded, last)` likho.** `loaded` raw table ke naam se un mahinon tak jaata hai jo phir se load hue. Raw table koi job nahi banata. Ek pair return karo:

- waves ki list, har wave `(month, job)` ki list;
- un runs ki list jo kabhi start nahi ho sakte, kyunki wo khud ka hi intezaar karte hain, seedhe ya doosron ke zariye.

Wave ke andar aur doosri list ke andar ka kram maayne nahi rakhta; program unhe sort karta hai. `add_months(month, n)` diya hua hai, jaise `add_months("2025-11", 3)` hai `"2026-02"`; `n` negative bhi ho sakta hai. Mahine `<` se compare ho sakte hain.
