## Samasya

**Auzaaron ko zyada se zyada k load me baanto taaki (size × total jurmana) ka jod sabse kam ho.**

```text
Input     Output
4 2       14
5 1 1 1
```

Do bhattiyon me jurmana 5 wala auzaar akela baithta hai aur jurmana 1 wale teeno saath. Isse 5 + 9 = 14 aata hai.

## Samasya samjho

- Har auzaar apna jurmana apne load ke size guna bharta hai.
- Auzaar kisi bhi kram me le sakte ho, to input ka kram matlab nahi rakhta.
- Khaali bhatti ka koi kharch nahi, aur ek aur bhatti use karna kabhi nuksaan nahi karta.

> **Note:** Do load ke beech do auzaar adla-badli karne se total (sizes ka antar) × (jurmano ka antar) se badalta hai.

## Hal tak pahuncho

### Example 1: haath se do load

Jurmane 2, 3, 4, 20 aur do bhattiyan lo. Ek akela aur teen saath ka kharch 20 + 3 · 9 = 47. Do aur do ka kharch 2 · 5 + 2 · 24 = 58. To 47 jeetta hai.

**Kyun ye example?** Best load sizes barabar nahi hain, isse dikhta hai ki barabar hisson me kaatna galat hai.

### Brute force

Har auzaar ke liye har bhatti try karo. 20000 auzaaron par ye k ki power 20000 tareeke hain.

### Optimal

Bada jurmana chhote jurmane se bade load me nahi hona chahiye, to sort karne ke baad har load ek block hai. `best[j]` pehle j auzaaron ka kharch rakho. Nayi bhatti deti hai `best[i] + (j − i) · (auzaar i+1 se j ka jod)`. Block pehle shuru ho to lamba karne ka extra kharch tezi se badhta hai, isliye `j` badhne par best `i` kabhi peechhe nahi jaata. Beech ka `j` solve karo, phir left half me sirf us `i` tak aur right half me usse aage dhoondo.

## Code likho

Input padho, `leastFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tempering-loads-hourly-fines-run]]

Time complexity O(k · n log n) hai aur extra space O(n) hai.

Aam galti: input ka kram rakhna, ya ek-ek karke sabse achha cut greedy se jodna.

**Pehle sabit karo ki groups block hain, phir aisa cut dhoondo jo sirf aage badhe.**
