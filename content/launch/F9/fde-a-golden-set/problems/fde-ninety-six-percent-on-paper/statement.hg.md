Wo test sawaal dhoondho jo model apne prompt mein pehle hi dekh chuka hai, aur unke bina score nikalo.

Crop advice line ke AI helper ko test set par 96 percent milte hain, par phone par kaam utna achha nahi. Uske prompt ke examples unhi calls se aaye jinse test set bana.

**`find_leaks(examples, golden, callbacks, limit)` likho.** `examples` prompt ke sawaal hain, `golden` test ke sawaal. Dono dicts ki list hain jinmein `id`, `text` aur `call` hain: us call ki id jisse sawaal aaya, ya `null`. Golden sawaal mein `passed` bhi hai.

Golden sawaal kisi example se **leaked** hai jab inmein se kam se kam ek baat sahi ho:

1. **Ek hi baatcheet.** Dono ki call hai, aur dono calls ek hi baatcheet ki hain. `callbacks` ek call se us pehle wali call ka dict hai jise wo aage badhati hai. Peeche chalte jao jab tak koi call dict mein na ho: wahi baatcheet ki pehli call hai. Do calls ek hi baatcheet ki hain jab unki pehli call barabar ho, chahe text kitne bhi alag hon.
2. **Lagbhag wahi words.** Har text ke words ka set lo: small letters, `. , ? ! - /` mein se har mark ek space ban jaaye, spaces par split. `common` un words ki ginti ho jo dono sets mein hain, aur `all` un words ki jo kam se kam ek mein hain. Example leak karta hai jab `common`, `all` ka `limit` percent ya zyada ho.

Ek dict **return karo** jismein ho:

- `leaks`: har leaked sawaal ke liye, `golden` ke kram mein, uski id aur us **pehle** example ki id ki list jo use leak karta hai;
- `shown`: poore set par `[passed, questions]`;
- `clean`: wahi, par sirf un sawaalon par jo leaked nahi hain.
