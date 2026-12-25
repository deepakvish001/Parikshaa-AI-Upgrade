## Samasya

**Ek cable jodo taaki sabse zyada village jodiyan kisi bhi ek cut se bach jayein.**

```text
Input   Output
6 6     10
1 2
2 3
3 1
3 4
4 5
4 6
```

Triangle ek safe group hai. Villages 4, 5 aur 6 bridges par latke hain. Triangle se 5 tak ka path band karne se paanch villages ki ring banti hai, yaani 10 jodiyan.

## Samasya samjho

- Jodi safe tab hai jab dono villages ke beech koi bridge na ho.
- Parallel cables kabhi bridge nahi hoti.
- Jawab me abhi safe jodiyan bhi gini jaati hain.

> **Note:** Bridges hatane ke baad har bacha tukda ek group hai, aur groups aur bridges milkar tree banate hain.

## Hal tak pahuncho

### Example 1: line par groups

Sizes 2, 1 aur 3 ke groups ek line me lo, do bridges se jude. Pehle se 1 aur 3 jodiyan safe hain, yaani 4. Poora path band karne se 2 guna 1, 2 guna 3 aur 1 guna 3 judta hai, yaani 11. Kul 15, 6 villages ki saari jodiyan.

**Kyun ye example?** Faayda group sizes ke products se banta hai, path ki lambai se nahi.

### Brute force

Har nayi cable try karo aur ek ek cable hatakar bridges dobara dhoondo. Kharcha lagbhag n square guna m square hai.

### Optimal

Low links se bridge tree banao. Nayi cable tree ke ek path ko ek group bana deti hai, to faayda us par har do sizes ke product ka sum hai. Sabse achha path pattiyon par khatam hota hai. Tree ka centre lo, size w. Usse nikle aadhe path ka total S aur pair sum P hai. Aadhe a aur b jodne par (P_a + w S_a) + S_a S_b + (P_b + w S_b) milta hai. Har b ke liye ye slope S_a wali lines ka point S_b par maximum hai, isliye Li Chao tree rakho aur ek ek branch daalo. Phir har bache hue hisse ke andar yahi dohrao.

## Code likho

Input padho, `safestPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-new-cable-most-safe-pairs-run]]

Time complexity O(n log² n + m) hai aur extra space O(n + m) hai.

Aam galti: har child ka sirf sabse bhaari aadha path rakhna. Halka path zyada jodiyan le ja sakta hai aur jeet sakta hai.

**Jab path ki value dono aadhon ko product me milati hai, to lines ke baare me socho.**
