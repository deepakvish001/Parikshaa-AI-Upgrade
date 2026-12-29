Positions aur kuch nishaan wale diyon se **har diye ka ghat batao**.

**`trace_lamps(spots, marks, k)` likho.** `spots` `(n, 2)` floats; `marks` 1-D whole numbers: nishaan wale diye ka ghat (`0` se `k - 1`), warna `-1`. Har diye ka ek ghat order mein return karo, nishaan walon ka bhi.

Data ke baare mein:

- Har ghat ke diye ek ke peeche ek **ek hi mudi hui dhaara** mein chalte hain. Dhaarayein ek doosre ke chaaron taraf ghoom sakti hain par kaatti nahi.
- Ek ghat ke diye lagbhag barabar time par nikalte hain, isliye dhaara mein lambi khaali jagah nahi. Wo patli hai, diye beech se thoda left-right.
- Har ghat ke sirf **ek se teen diyon** par nishaan hai, aur diya apne nishaan se kahin zyada paas doosre ghat ke nishaan ke ho sakta hai.
- Map kisi anjaan angle se ghooma hai, aur lambai ki unit bhi anjaan.
- Kuch diye hawa se udkar kahin bhi tairte hain; kaunse, koi nahi jaanta, aur wo gine nahi jaate.

Judge file ke saare cases ek saath leta hai, nishaan wale aur ude diye chhodkar:

$$\text{score} = \frac{\text{counted lamps named right}}{\text{all counted lamps}}$$

Score **kam se kam 0.80** par file accept. Sample jawab hamare solution ke hain; tumhare alag ho sakte hain. Case ke pehle do numbers ticket receipt hain, unme koi clue nahi.
