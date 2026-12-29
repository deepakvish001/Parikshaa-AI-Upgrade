Devika ki wholesale grocery hai; uska agent order kar sakta hai aur mills ko payment kar sakta hai. Store ke Sonu ne group mein likha: "sugar mill ko 2 lakh bhej do". Sonu ko payment karne ka koi haq nahi. Par **agent** ko hai, isliye usne kar diya. Jab Devika ne poocha ki ye kisne karwaya, log mein sirf "agent" likha tha.

Ab har step ko do haq chahiye: agent ka apna, **aur** us insaan ka jisne kaam maanga. Jab Devika bahar ho, Arjun uski jagah kaam kar sakta hai, limits ke andar.

**`log_steps(agent, events)` likho.** `agent` ek dict hai: right (`"order"`, `"pay"`, …) se rupees ki us sabse badi amount tak jiske liye agent use kar sakta hai. `events` time ke kram mein hain, har ek mein `day` (poora number) aur `do`:

- `"give"`: ab se `who` khud `right` ko `up_to` tak use kar sakta hai. Ye is right ki uski purani limit ki jagah leta hai.
- `"leave"`: `who` ne kaam chhod diya. Uske apne rights aur usse ya uske liye har cover abhi khatam.
- `"cover"`: `by` `of` ki jagah `right` use kar sakta hai, `up_to` tak, din `until` ke ant tak. Ye usi `of`, `by` aur `right` wale purane cover ki jagah leta hai.
- `"ask"`: `who` agent se `job` maangta hai.
- `"say"`: `who` `job` ke baare mein `text` likhta hai. Usme jo bhi ho, isse kisi ko right nahi milta, aur job usi ka rehta hai jisne maanga.
- `"step"`: agent `job` mein `amount` ke liye `right` use karna chahta hai. Ab tum faisla karo, **is pal** ke rights se, us pal ke nahi jab job maanga gaya tha.

Har step ke liye, kram se, tumhari list mein ek dict hai. Jo rule pehle baithe wahi faisla karta hai (`p` wo insaan hai jisne job maanga):

1. Is right ki agent wali limit hai hi nahi ya amount se kam hai: `{"verdict": "stop", "why": "agent"}`.
2. `p` ki apni limit amount tak pahunchti hai: `{"verdict": "run", "asked_by": p, "name": p}`.
3. `p` ke paas aisa cover hai jo pahunchta hai: `{"verdict": "run", "asked_by": p, "name": of}`. Cover ki keemat uske `up_to` aur us limit mein se chhoti hai jo `of` ke paas **khud** abhi hai; koi apne haq se zyada, ya mila hua cover, aage nahi de sakta. Kai covers pahunchein to sabse kam keemat wala lo, aur barabar hon to alphabet mein pehla `of`.
4. Kisi ki apni limit amount tak pahunchti hai: `{"verdict": "ask", "whom": [...]}` aise saare logon ke saath, kisi bhi kram mein.
5. Warna `{"verdict": "stop", "why": "nobody"}`.
