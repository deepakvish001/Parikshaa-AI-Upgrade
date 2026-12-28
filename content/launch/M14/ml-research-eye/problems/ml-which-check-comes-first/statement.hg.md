Ek model lab mein achha chala aur asli kaam mein fail ho raha hai. Team ke paas mumkin causes ki list hai aur checks ki list. Har cause ke liye pata hai ki check kya dikhayega. Sabse kam paise mein sahi fix jaanne ke liye kaunse checks chalayein, aur kis kram mein?

### Kya pata hai

- `H` **causes** mein se theek ek sach hai. Cause `h` ka ek weight hai; uski probability uska weight bhaag saare weights ka sum hai.
- Har cause ka ek **fix** hai, ek number se bataya hua. Kai causes ka fix ek hi ho sakta hai.
- `E` **checks** hain. Check `e` ki ek price hai, aur har cause ke liye wo outcome jo wo us cause ke sach hone par dikhata hai. Outcome mein koi chance nahi hai.
- Check ko **kit** chahiye ho sakti hai (kiraye ki machine, labelled data set). Kit ki apni price hai, jo sirf ek baar lagti hai: use maangne wale pehle check se theek pehle. Usi kit wale baad ke checks sirf apni price dete hain.

### Search kab khatam hai

Kuch checks ke baad cause **ab bhi mumkin** hai agar wo dikhe hue saare outcomes se mel khaata ho. Search khatam hai jab inmein se ek sach ho:

1. ab bhi mumkin saare causes ka fix ek hi hai, ya
2. poori list mein koi check ab bhi mumkin causes ke beech do alag outcomes nahi rakhta, yaani aur kuch seekha nahi ja sakta.

Agar search shuru mein hi khatam hai to kharch 0 hai. Jo search khatam nahi, use aage chalna hi hoga.

### Plan ke do tareeke

**Fixed plan** pehle se checks ka ek set bata deta hai aur un sab ko chalata hai. Wo achha hai agar uske baad search khatam ho, chahe koi bhi cause sach ho. Uska kharch uske checks ki prices plus unhe chahiye saari kits ki prices hai.

**Adaptive plan** har agla check ab tak ke outcomes dekh kar chunta hai, aur search khatam hote hi ruk jaata hai. Uska kharch sach wale cause par tika hai, isliye use **expected** kharch se naapa jaata hai.

**Teen functions likho,** pehla baaki dono mein kaam aata hai. `fix`, `price`, `kit` aur `kit_price` lists hain; `kit[e]` 0 hai jab check ko kit nahi chahiye, warna uski kit ka number, 1 se ginkar; `shows[e][h]` cause `h` ke sach hone par check `e` ka outcome hai.

- `is_over(causes, fix, shows)` batata hai ki search khatam hai ya nahi, jab theek wahi causes ab bhi mumkin hon jo list `causes` mein hain (0 se ginkar).
- `fixed_plan(fix, price, kit, kit_price, shows)` achhe fixed plan ka sabse chhota kharch return karta hai.
- `adaptive_plan(weight, fix, price, kit, kit_price, shows)` adaptive plan ka sabse chhota expected kharch lowest terms wale fraction mein return karta hai: whole numbers ki jodi, upar aur neeche.

Functions ke aas paas ka program cases padhta hai aur results print karta hai.
