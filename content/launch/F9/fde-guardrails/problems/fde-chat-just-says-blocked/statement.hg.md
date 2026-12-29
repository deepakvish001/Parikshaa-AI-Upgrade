Wo ek kaam ka text chuno jo member ko tab dikhe jab checks chat ka message rok dein.

Ek health insurance company ki chat ne chest pain ke sawaal par `BLOCKED rule med_07, score 0.91` dikha diya. Logon ko kuch **kaam ki** baat batani hai, aur rules ke baare mein kuch nahi.

**`tell_member(results, texts, lang, ref)` likho.**

- `results`: is message ke checks, jis kram mein wo chale: dicts jinme `check` (uska naam), `verdict` aur `note` hain. Verdict `"pass"` hai, `"stop"` hai, ya `"error"`, jab check khud toot gaya. Note kabhi mat dikhao.
- `texts`: `texts[name]` ek dict hai, `rank` aur `say` ke saath, aur `say` mein har language ka text hai. `other` aur `busy` naam hamesha hote hain.

1. Koi bhi check `"stop"` kahe to **ek** text dikhao: ruke hue checks mein se jiska `rank` **sabse chhota** ho, barabar hon to jo pehle chala. Jo ruka hua check `texts` mein nahi, wo `other` ki entry use karta hai, usi ke rank ke saath.
2. Koi `"stop"` na kahe par koi `"error"` kahe, to `busy` ka text dikhao.
3. Sab pass ho gaye, ya koi check tha hi nahi, to `None` return karo.

Text language `lang` mein lo. Wo na ho ya khaali ho, to `"en"` lo, jo hamesha hota hai aur kabhi khaali nahi hota. Har `{ref}` ki jagah `ref` rakho, yaani is chat ka number. Aur kuch mat badlo, doosre curly brackets bhi nahi.

**Taiyaar text return karo, ya `None`** jab model ka jawab dikhaya ja sakta hai.
