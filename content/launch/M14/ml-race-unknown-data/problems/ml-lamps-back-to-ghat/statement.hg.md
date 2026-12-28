Tyohaar ki raat ko kuch ghaton se chhote diye nadi mein chhode jaate hain. Ek ghat ke diye ek ke peeche ek **ek hi mudi hui dhaara** mein chalte hain. Dhaarayein ek doosre ke chaaron taraf ghoom sakti hain, par ek doosre ko kaatti nahi. Aadhi raat ko ek drone har diye ki jagah likh leta hai. Har ghat ke sirf **ek se teen diyon** par nishaan hai jo batata hai ki wo kahan se chale the.

**Har diye ka ghat batao.** Koi bhi tareeka chalega; sirf score gina jaata hai.

Drone chalane wala data ke baare mein ye kehta hai:

- Ek ghat ke diye lagbhag barabar samay par nikalte hain, isliye dhaara mein koi lamba khaali hissa nahi hota. Dhaara patli hai, diye uske beech se thoda baayein aur daayein hote hain.
- Ek diya apne ghat ke kisi bhi nishaan se door aur doosre ghat ke nishaan ke bahut paas ho sakta hai.
- Naksha kisi anjaan angle se ghuma hua hai, aur uski lambai ki unit bhi pata nahi.
- Kuch diye hawa se ud gaye aur ab kahin bhi tair rahe hain. Koi nahi bata sakta ki kaunse, aur wo score mein nahi gine jaate.

**`trace_lamps(spots, marks, k)` likho.** `spots` `(n, 2)` shape ka float array hai. `marks` 1-D whole-number array hai: nishaan wale diye ka ghat (`0` se `k - 1`), aur bina nishaan wale ke liye `-1`. Har diye ke liye ek ghat number return karo, usi kram mein, nishaan walon ke liye bhi.

Judge ek test file ke saare cases ko ek saath leta hai. Nishaan wale aur ude hue diye chhod diye jaate hain:

$$\text{score} = \frac{\text{counted lamps named right}}{\text{all counted lamps}}$$

File tab accept hoti hai jab score **kam se kam 0.88** ho. Samples mein dikhaye jawab hamare apne solution ke hain; tumhare alag ho sakte hain.

Case ki pehli line ek ticket hai. Uske pehle do numbers judge ki raseed hain aur unmein koi ishaara nahi hai.
