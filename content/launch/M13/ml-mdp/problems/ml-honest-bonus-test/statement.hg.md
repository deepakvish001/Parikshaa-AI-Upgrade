Kabir ek puppy robot ko chappal laana sikha raha hai. Madad ke liye wo kamre `s` se kamre `s2` ki har chaal par toffee ka bonus `F(s, s2)` deta hai. Bonus ka kharab table galat cheez sikhata hai: puppy toffee ke liye gol gol ghoomta rehta hai. Ek tarah ka table surakshit hai. Har kamre `s` ka ek chhupa hua **mark** $\Phi(s)$ hai, aur har chaal ka bonus ye hai

$$F(s, s_2) = \gamma \cdot \Phi(s_2) - \Phi(s)$$

yahan $\gamma$ `gamma` hai, yaani discount. Aisa table kabhi nahi badalta ki kaunsa bartaav sabse achha hai. Use hum **honest** kehte hain.

Kabir tumhe table dikhata hai, marks nahi. **`find_marks(n, src, dst, bonus, gamma)` likho.** Kamron ke number 0 se `n - 1` tak hain. Chaal `i` kamre `src[i]` se kamre `dst[i]` jaati hai aur uska bonus `bonus[i]` hai. Batao ki kya koi marks **saari** chaalein samjha sakte hain.

- Agar nahi, to `None` return karo.
- Agar haan, to `n` marks ka float array return karo.

Do kamre ek hi **group** mein hain jab chaalon ki koi kadi unhe jodti ho, chaahe kisi bhi disha mein. Kuch groups mein marks ka ek hi set fit hota hai: wahi return karo. Baaki mein kai set fit hote hain: wo return karo jisme **group ke sabse chhote number wale kamre ka mark 0** ho. Bina chaal wala kamra apne aap mein ek group hai.

Koi chaal usi kamre mein wapas ja sakti hai, aur kamron ki ek hi jodi kai baar aa sakti hai. Chaal ko samjhaya hua tab maano jab dono taraf ka farq 0.000001 se zyada na ho. Jo table honest nahi hai, usme koi bhi marks kisi na kisi chaal ko 0.0001 se zyada galat chhodte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
