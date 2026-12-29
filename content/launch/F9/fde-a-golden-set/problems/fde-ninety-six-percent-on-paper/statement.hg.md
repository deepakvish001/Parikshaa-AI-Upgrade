Crop advice line ke AI helper ko test set par 96 percent milte hain. Phone par kisaan kuch aur hi batate hain. Helper ke prompt mein hal kiye hue examples hain, yaani sawaal aur uska perfect jawab, aur kisi ne unhe calls ke usi dher se liya jisse test set bana. Aisa sawaal sirf yaaddaasht naapta hai.

**`find_leaks(examples, golden, callbacks, limit)` likho.** `examples` prompt ke sawaal hain, `golden` test ke sawaal. Dono dicts ki list hain jinmein `id`, `text` aur `call` hain, aakhri yaani us call ki id jisse sawaal aaya, ya `null` agar kisi ne khud banaya. Golden sawaal mein `passed` bhi hai.

Golden sawaal kisi example se **leaked** hai jab inmein se kam se kam ek baat sahi ho:

- **Ek hi baatcheet.** Dono ki call hai, aur dono calls ek hi baatcheet ki hain. `callbacks` ek call se us pehle wali call ka dict hai jise wo aage badhati hai. Peeche chalte jao jab tak koi call dict mein na ho: wahi baatcheet ki pehli call hai. Do calls ek hi baatcheet ki hain jab unki pehli call barabar ho. Tab text kaafi alag bhi ho sakta hai, doosri bhasha mein bhi.
- **Lagbhag wahi words.** Har text ke words ka set lo: small letters, `. , ? ! - /` mein se har mark ek space ban jaaye, spaces par split. `common` un words ki ginti ho jo dono sets mein hain, aur `all` un words ki jo kam se kam ek mein hain. Example leak karta hai jab `common`, `all` ka `limit` percent ya zyada ho.

Ek dict lautao jismein ho:

- `leaks`: har leaked sawaal ke liye, `golden` ke kram mein, uski id aur us **pehle** example ki id ki list jo use leak karta hai;
- `shown`: poore set par `[passed, questions]`;
- `clean`: wahi, par sirf un sawaalon par jo leaked nahi hain.
