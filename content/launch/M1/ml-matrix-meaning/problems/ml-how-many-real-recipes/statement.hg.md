Ek photo lab developer recipes ki notebook rakhta hai. Table `A` mein har recipe ki ek row aur har powder ka ek column hai; number batata hai ki powder kitna dalta hai (zero se kam: filter use nikaal leta hai).

Recipe **nayi** hai jab wo notebook mein **apne upar** ki recipes se nahi ban sakti. Doosri recipes se banane ke liye har ek ki koi bhi maatra le sakte ho, negative bhi, aur unhe jod sakte ho. Sirf zeros wali recipe kabhi nayi nahi hoti. Nayi recipes ki ginti ko table ka **rank** kehte hain.

Har likhne wale ne apni unit li, isliye ek row mein numbers $10^{10}$ ke paas aur agli mein $10^{-10}$ ke paas ho sakte hain. Aur computer round karta hai, isliye jo 0 hona chahiye wo ek chhota sa number nikal sakta hai. Ye niyam lo: recipe mein se wo sab nikaal do jo upar ki nayi recipes samjha deti hain. Agar

$$\text{largest } |\text{leftover}| \le 10^{-9} \cdot \text{largest } |\text{number in this recipe as written}|$$

to kuch nahi bacha aur recipe nayi nahi hai. Yahan leftover matlab jo bacha, aur daayein taraf is recipe ka likha hua sabse bada number hai. Tests mein bina rounding ke nikala leftover ya to theek 0 hai ya is line se bahut upar, isliye har saavdhaan tareeka ek hi jawab deta hai.

**`new_recipes(A)` likho.** `A` ek `(m, n)` float array hai. Nayi recipes ke row numbers list mein return karo, 1 se ginte hue, upar se neeche. Aas paas ka program unki ginti aur phir list print karta hai. `A` ko mat badalna.
