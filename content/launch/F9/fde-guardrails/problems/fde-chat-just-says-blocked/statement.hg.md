Health insurance company ki ek member ne raat ko likha: "Chest pain since dinner, is the ambulance covered?" Do checks ne message rok diya, aur chat ne dikhaya: `BLOCKED rule med_07, score 0.91`. Usne app band kar di. Company chahti hai ki logon ko kuch **kaam ki** baat batayi jaaye, aur hamare rules ke baare mein kuch nahi.

**`tell_member(results, texts, lang, ref)` likho.**

`results` is message ke checks hain, usi kram mein jisme wo chale. Har ek dict hai, `check` (uska naam), `verdict` aur `note` ke saath. Verdict `"pass"` hai, `"stop"` hai, ya `"error"`, jab check khud hi toot gaya. Note sirf hamari team ke liye hai: use kabhi mat dikhao.

`texts` batata hai ki har check kya bolta hai: `texts[name]` ek dict hai, `rank` aur `say` ke saath, aur `say` mein har language ka text hai. Do naam hamesha hote hain: `other` aur `busy`.

1. Kam se kam ek check `"stop"` kahe to **ek** text dikhta hai: ruke hue checks mein se jiska `rank` **sabse chhota** ho; rank barabar hon to jo pehle chala. Jis ruke hue check ki `texts` mein entry nahi, wo `other` ki entry use karta hai, `other` ke hi rank ke saath.
2. Koi `"stop"` na kahe par kam se kam ek `"error"` kahe, to `busy` ka text dikhao. Jo jawab check nahi hua, use hum kabhi nahi dikhate.
3. Sab pass ho gaye, ya koi check tha hi nahi, to `None` return karo: model ka jawab dikhaya ja sakta hai.

Text member ki language `lang` mein lo. `say` mein wo language na ho, ya uska text khaali ho, to `"en"` lo, jo hamesha hota hai aur kabhi khaali nahi hota. Text mein har `{ref}` ki jagah `ref` rakho, yaani is chat ka number. Aur kuch mat badlo, chahe text mein doosre curly brackets hon.
