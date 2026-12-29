## Samasya

**Har woh wajah dhoondho jisse `FLT_NO`, `BUS_MST` ki key nahi ho sakta: 2 ya zyada rows par aayi values, aur bina value wali rows.**

## Samasya samjho

Depot ke logon ko poora yakeen hai, par woh aaj dikhne wali buses ki baat karte hain. Table ko 20 saal yaad hain. Purani bus biki to uska number nayi bus par paint kar diya gaya.

Key 2 vaade karti hai: koi value repeat nahi hoti, aur koi value missing nahi hoti. Dono check karne hain.

> **Note:** Repeat hue number par join fail nahi hota. Woh chupchaap har trip 2 buses ko de deta hai, aur totals badh jaate hain.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 repeat dikhata hai aur sample 2 missing number. Sample 2 mein kuch repeat nahi hota, isliye sirf repeat ki jaanch kehti "haan, key hai", aur bus 2 har join se gayab ho jaati.

`GROUP BY flt_no` har value ka ek group banata hai. Grouping mein saare NULL 1 group mein jaate hain, jabki comparison mein NULL, NULL ke barabar nahi hota. Isliye ek hi query dono galtiyan dekh leti hai.

Group tab rakho jab usme 1 se zyada row ho, ya woh NULL wala group ho. Ye groups ke baare mein sawaal hai, isliye `HAVING` mein jaata hai.

> **Note:** `COUNT(*)` lo. `COUNT(flt_no)` NULL ko chhod deta hai, aur missing numbers wale group ke liye 0 dikhata.

## Code likho

Pehla tab 2 conditions wala ek `HAVING` lagata hai. Doosra 2 wajah alag-alag likhta hai.

[[code-tabs]]

## Jaancho aur seekho

4 buses par ek number, same plate ke saath do baar daali gayi bus, aur woh table try karo jisme sab theek hai.

**Time complexity:** `n` buses ke liye `O(n log n)`, kyunki grouping values ko sort karti hai. `FLT_NO` par index ho to woh sorted milti hain, aur ye `O(n)` hai.

**Kisi column par join karne se pehle data se poocho ki woh key hai ya nahi.**
