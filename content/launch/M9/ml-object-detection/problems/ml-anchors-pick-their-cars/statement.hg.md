Car detector ke paas bahut se pehle se bane boxes hote hain, yaani **anchors**. Training se pehle har anchor ko batana padta hai ki kya seekhna hai: koi ek asli car, ya "yahan kuch nahi hai". Hum sirf ye dekhte hain ki har anchor har car ko kitna dhakta hai.

`iou` ek `(A, G)` array hai: row `i` anchor `i` hai, column `j` car `j` hai, aur value unka overlap hai, 0 se 1 tak.

**Step 1, har anchor car dhoondhta hai.** Anchor ki row ki sabse badi value lo. Agar wo kai cars mein barabar ho, to sabse chhote index wali car lo. Phir

- value `high` ke barabar ya zyada ho, to anchor ko us car ka index milta hai
- value `low` se kam ho, to anchor ko `-1` milta hai: background
- warna `-2` milta hai: pakka nahi, training ise chhod deti hai

**Step 2, har car anchor dhoondhti hai.** Chhoti car ke liye shayad koi anchor `high` se upar na ho. Isliye har car apne column ki sabse badi value wala anchor leti hai, aur kai anchors mein wo barabar ho to sabse chhote index wala. Ab us anchor ko yahi car milti hai, step 1 ne kuch bhi diya ho. Do apvaad hain:

- jis car ki sabse badi value 0 hai wo kuch nahi leti
- agar kai cars ek hi anchor lein, to wo us car ko milta hai jiska overlap uske saath sabse bada hai, aur barabar hone par sabse chhote index wali ko. Baaki cars doosra anchor nahi dhoondhti.

**`match_anchors(iou, low, high)` likho.** Do integer arrays return karo: har anchor ka result, `A` numbers, aur ant mein har car ke paas kitne anchors hain, `G` numbers. Agar koi car nahi hai (`G = 0`), to har anchor background hai aur doosra array khaali hai. `iou` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
