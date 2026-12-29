## Samasya

**Har overdue loan dikhao, woh bhi jiske liye kisi ko yaad nahi dilaya gaya, aur sirf woh reminders gino jo gine jaate hain.**

## Samasya samjho

"List ke har loan ka reminder hai" library ke baare mein achhi khabar nahi hai. Yeh query ke baare mein ek fact hai: woh **sirf** achhe reminder wale loans dikhati hai.

Likhne wale ne `LEFT JOIN` likha, yaani woh baaki loans rakhna chahta tha. Uske baad loan 501 ke liye `r` ke har column mein NULL hai. Phir `WHERE` poochta hai `r.res_cd = 'D'`, NULL `'D'` nahi hai, aur row chali jaati hai. List jin logon ke liye bani thi, unhi ko chhupati hai.

> **Note:** Koi list saabit kare ki sab theek hai to poocho ki usme se kaun gayab ho sakta hai. Bahar ka ek naam, yahan M-88, use andar ki kisi bhi row se behtar jaanchta hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein loan 501 ka koi reminder nahi, loan 502 ke 2 achhe reminders ke beech ek fail hua, aur loan 503 renew hua tha.

Har condition padho aur poocho ki woh kiske baare mein hai:

- bahar hai, aur aaj se pehle due hai: **loan** ke baare mein, isliye `WHERE`;
- pahuncha, aur due din ke baad bheja gaya: **reminder** ke baare mein, isliye `ON`.

Jis loan mein kuch nahi juda uske liye `COUNT(r.rmd_no)` 0 deta hai aur `MAX` NULL.

Aam aadha ilaaj hai `OR r.rmd_no IS NULL`. Usse loan 501 wapas aa jaata hai. Par 1 fail reminder wale loan ka partner hai, isliye woh NULL nahi, aur `'D'` bhi nahi. Us reader tak koi pahuncha hi nahi, aur woh ab bhi chhupa hai.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Sirf fail reminders wala loan, bina jawab wala, aur wapas aa chuka loan try karo.

**Time complexity:** `L` loans aur `R` reminders ke liye `O(L + R log R)`.

**Saturday se pehle Sadhana ko 0 reminders wale loans sabse pehle do.** Uska asli sawaal wahi hain.
