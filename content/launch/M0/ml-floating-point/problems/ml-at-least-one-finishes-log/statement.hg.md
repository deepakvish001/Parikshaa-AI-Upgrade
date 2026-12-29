$n$ independent chances ke logs diye hain. Unme se **kam se kam ek** ke hone ke chance ka log lautao.

Bachcha $i$ daud $p_i$ chance se poori karta hai, baaki bachchon se alag (independent). Kam se kam ek bachche ke poora karne ka chance hai

$$P = 1 - (1 - p_1) \cdot (1 - p_2) \cdots (1 - p_n)$$

Kuch chances float ke liye bahut chhote hain, aur kuch 1 ke itne paas ki float unhe 1 bana deta hai. Isliye sirf natural logs $l_i = \log p_i$ rakhe jaate hain.

- `0` matlab 1 ka log: ye bachcha pakka poora karta hai.
- `-inf` matlab 0 ka log: ye bachcha pakka fail hota hai.
- Baaki har log `-10000` aur `-1e-300` ke beech hai. `-10000` us chance ka log hai jisme point ke baad 4000 se zyada zeros hain; `-1e-300` 1 se zara se chhote chance ka hai.

**`log_any_finishes(logs)` likho.** `logs` 1-D float array hai jisme $n$ values $l_i$ hain.

**$\log P$ return karo**, jo 0 ya usse kam hota hai, ya `-inf` jab koi poora nahi kar sakta.

- **Har** allowed input par kam se kam 9 leading digits sahi hone chahiye.
- 0 se `1e-290` se bhi kam doori wala jawab 0 maana jaata hai.
- Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
