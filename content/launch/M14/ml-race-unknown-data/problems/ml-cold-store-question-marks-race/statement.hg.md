Ek cold store fruit ke har lot ko andar rakhne se pehle `d` readings se jaanchta hai. Ek hafte baad maalik ko pata chalta hai ki lot kharaab hua (`1`) ya theek raha (`0`). Naye lots ke liye use kharaab hone ka **chance** chahiye.

Sheets question marks se bhari hain: kai columns mein ek tihaai ya usse zyada readings gaayab hain, aur shaayad hi kisi lot ki row poori hai. Koi column upar se neeche tak poora khaali bhi ho sakta hai. Clerk kehta hai: "Kabhi meter vyast tha. Kabhi maine fruit dekha aur zaroorat nahi samjhi. Kabhi reading ajeeb lagi to chhod di." Kaunsa column kaisa hai, kisi ko nahi pata.

Maalik ke bhatije ne har column ke question marks ki jagah us column ka mean rakha aur ek theek-thaak model train kiya. Uske chances kharaab nikle, aur zyada data se bhi fayda nahi hua.

**`spoil_chance(train, label, fresh)` likho.** `train` ek `(n, d)` float array hai jismein question mark ki jagah `nan` hai, `label` mein `n` values 0 ya 1 hain, aur `fresh` waisa hi `(m, d)` array hai. 0 se 1 ke beech `m` chances return karo. Inputs ko mat badalna.

Chance $p$ ko pehle $[0.001,\ 0.999]$ ke andar laaya jaata hai. Har naye lot ka sach $y$ ho, to case ka loss natural logarithm ke saath ye hai:

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log (1 - p_i) \right)$$

**Bar: file ke cases par $L$ ka mean zyada se zyada `0.38`.** Har lot ke liye 0.5 bolne par lagbhag 0.69 lagta hai. Koi bhi tareeka chalega, aur tumhara output dikhaye gaye output jaisa hona zaroori nahi. Har case ek alag store hai, apne columns aur apne clerk ke saath.

Function ke aas paas ka program cases padhta hai aur tumhare chances print karta hai.
