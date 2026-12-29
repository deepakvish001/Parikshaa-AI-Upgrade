Agent ke har step ke liye tay karo ki wo chalega ya nahi: agent ke apne rights se **aur** us insaan ke rights se jisne kaam maanga.

Sonu ko payment ka haq nahi. Usne Devika ki grocery ke agent se mill ko payment karne ko kaha, aur ho gaya, kyunki **agent** ko haq hai. Jab Devika bahar ho, Arjun uski jagah kaam kar sakta hai, limits ke andar.

**`log_steps(agent, events)` likho.** `agent` ek dict hai: right (`"order"`, `"pay"`, …) se rupees ki us sabse badi amount tak jiske liye agent use kar sakta hai. `events` time ke kram mein hain, har ek mein `day` (poora number) aur `do`:

- `"give"`: ab se `who` khud `right` ko `up_to` tak use kar sakta hai. Ye is right ki uski purani limit ki jagah leta hai.
- `"leave"`: `who` ne kaam chhod diya. Uske apne rights aur usse ya uske liye har cover abhi khatam.
- `"cover"`: `by` `of` ki jagah `right` use kar sakta hai, `up_to` tak, din `until` ke ant tak. Ye usi `of`, `by` aur `right` wale purane cover ki jagah leta hai.
- `"ask"`: `who` agent se `job` maangta hai.
- `"say"`: `who` `job` ke baare mein `text` likhta hai. Isse na kisi ko right milta hai, na maangne wala badalta hai.
- `"step"`: agent `job` mein `amount` ke liye `right` use karna chahta hai. **Is pal** ke rights se faisla karo.

**Har step ke liye ek dict wali list return karo, kram se.** Jo rule pehle baithe wahi faisla karta hai (`p` wo insaan hai jisne job maanga):

1. Is right ki agent wali limit hai hi nahi ya amount se kam hai: `{"verdict": "stop", "why": "agent"}`.
2. `p` ki apni limit amount tak pahunchti hai: `{"verdict": "run", "asked_by": p, "name": p}`.
3. `p` ke paas aisa cover hai jo pahunchta hai: `{"verdict": "run", "asked_by": p, "name": of}`. Cover ki keemat uske `up_to` aur us limit mein se chhoti hai jo `of` ke paas **khud** abhi hai; `of` ko mila hua cover nahi ginta. Kai pahunchein to sabse kam keemat wala lo, phir alphabet mein pehla `of`.
4. Kisi ki apni limit amount tak pahunchti hai: `{"verdict": "ask", "whom": [...]}` aise saare logon ke saath, kisi bhi kram mein.
5. Warna `{"verdict": "stop", "why": "nobody"}`.
