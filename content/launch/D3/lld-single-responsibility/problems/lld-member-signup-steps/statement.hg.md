**Club ke sign-up ko chhote hisson se dobara banao, taaki ek hissa fail ho to baaki ko nuksaan na ho.**

Starter ka `SignUp.join` sab kuch khud karta hai: pakke rules, members ki apni list, extra steps aur audit. Ek step fail hota hai to sab ruk jaata hai.

`Form` (`name`, `age`, `plan`) aur teen interface diye hue hain:

- `Rule`: `problem(form)` ek shabd deta hai, ya khaali text jab sab theek ho.
- `Step`: `name()`, aur `run(number, form)`, jo **throw kar sakta hai**.
- `Audit`: `write(line)`, ye bhi **throw kar sakta hai**.

Ye jo throw karte hain wo Python `RuntimeError`, Java `RuntimeException`, C++ `runtime_error`, JavaScript `Error` hai. Likho:

- `NameRule(least)`: problem `short` hai jab naam mein `least` se kam characters hon.
- `AgeRule(least, most)`: `least` se kam par `young`, `most` se upar `old`.
- `MemberBook()`: `has(name)`; `add(form)` member ko rakhta hai aur number 1, 2, 3, … deta hai; `count()`.
- `SignUp(book, audit)`, jisme `addRule(rule)`, `addStep(step)`, `join(form)` aur `retry()` hain.

`join(form)` is kram mein chalta hai:

1. **Har** rule se poocho, jodne ke kram mein, aur problems jama karo. Book mein naam ho to `taken` sabse end mein aata hai.
2. Problems hon to audit ko `refuse asha short young` milta hai, aur `join` `refused short young` deta hai. Aur kuch nahi hota.
3. Warna member ko book mein jodo. Audit ko `join asha 1` milta hai.
4. Har step chalao, jodne ke kram mein. Koi throw kare to audit ko turant `late mail asha` milta hai, wo step retry ka intezaar karta hai, aur agla step chalta hai.
5. `member 1` return karo, ya fail hue steps ke naam ke saath `member 1 late mail gift`.

`retry()` is desk ke ruke hue steps ek baar phir chalata hai, jis kram mein wo fail hue the, usi number aur form ke saath. Jo chal gaya uske liye audit ko `done mail asha` milta hai, aur wo ab ruka nahi rehta. Jo throw kare wo apni jagah par rehta hai, aur kuch nahi likha jaata. Return karo kitne chale.

Audit throw kare to wo line kho jaati hai aur baaki sab hamesha jaisa chalta hai.

Do desk, `gate` aur `web`, do `SignUp` objects hain jinke beech **ek book aur ek audit** hai. Rules, steps aur ruka hua kaam har desk ka apna hai.

Python mein methods ke naam `add_rule` aur `add_step` hain.
