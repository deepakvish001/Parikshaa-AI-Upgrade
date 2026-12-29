## Samasya

**Gino ki kitne drivers ka phone kisi insaan ne likha hai, aur kitnon mein 3 tarah ka "kuch nahi" hai.**

## Samasya samjho

Purana column "mujhe nahi pata" kai tareekon se kehta hai, kyunki pichhle 20 saal ke har form ka apna tareeka tha.

- NULL: kisi ne kabhi poocha hi nahi.
- Khaali text, ya sirf spaces: kisi ne box khaali chhod diya.
- `0000000000`: form ne khud bhar diya.

> **Note:** NULL kisi ke barabar nahi hota, NULL ke bhi nahi. `phn = NULL` ko kabhi koi row nahi milti; `phn IS NULL` ko milti hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein har kism kam se kam ek baar hai. `COUNT(phn)` wahan 7 mein se 6 deta, aur manager maan leta ki 6 drivers ko SMS milega. Asal mein 3 ko milega.

Ek-ek kism lo. Bina `ELSE` wala `CASE` us kism ki row ke liye 1 aur baaki ke liye NULL deta hai, aur `COUNT` NULL ko chhod deta hai. isliye table ko ek baar padhne se saare 5 numbers mil jaate hain.

NULL ka `TRIM` bhi NULL hi hai, aur NULL se comparison kabhi sach nahi hota. Isliye NULL phone sirf `no_value` mein jaata hai.

> **Note:** `SUM(CASE ... ELSE 0 END)` bhi chalta hai, jab tak table khaali na ho: tab woh NULL deta hai, aur `COUNT` 0 deta hai.

## Code likho

Pehla tab ek hi pass mein kaam karta hai. Doosra 5 chhote sawaal poochta hai; padhna aasaan hai, par table 5 baar padhta hai.

[[code-tabs]]

## Jaancho aur seekho

Dekho ki 4 kismon ka jod `drivers` ke barabar hai. Nahi hai to koi kism chhoot gayi ya do baar gini gayi.

**Time complexity:** `n` drivers ke liye `O(n)`, kyunki har row ek baar padhi jaati hai. Index se fayda nahi, kyunki saari rows chahiye.

**Manager ko woh number batao jo kaam ka hai, woh nahi jo bas NULL nahi hai.**
