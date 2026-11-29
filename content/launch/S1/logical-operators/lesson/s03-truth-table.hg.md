**Truth table** true aur false ka har jod aur uska nateeja dikhati hai. 2 conditions ke saath sirf 4 rows hain, isliye kisi bhi niyam ko haath se poora jaanch sakte ho. Upar wali table yaad karne layak hai.

Do niyam, jinhe **De Morgan ke niyam** kehte hain, batate hain ki judi condition ko kaise ulta karein:

- `!(A && B)` wahi hai jo `!A || !B`.
- `!(A || B)` wahi hai jo `!A && !B`.

Shabdon me: "nahi (umar theek aur lambai theek)" matlab "bahut chhota **ya** bahut kam lamba". Ulta karte waqt `&&` `||` ban jaata hai aur har hissa ulta hota hai. Udaharan 3 ye use karta hai: `!(20 <= temp && temp <= 30)` wahi hai jo `temp < 20 || temp > 30`.
