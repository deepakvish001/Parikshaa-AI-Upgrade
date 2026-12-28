## Samasya

**Team ko har din ke sabse bade scores budget tak check karne do, aur batao ki isse kitna fraud pakda jaata hai.**

```text
Input                                       Output
1                                           0.500000 0.666667 0.571429
6 2
1 1 2 1 2 2
0.9000 0.3000 0.8000 0.6000 0.4000 0.7000
1 0 0 0 1 1
500 200 300 100 900 700
```

Chaar transfer check hote hain, har din do, aur rows 0 aur 5 fraud hain. Chhoote hue fraud, row 4, mein 2100 mein se 900 rupaye hain.

## Samasya samjho

- Budget har din ka apna alag hai.
- Chhota din precision ke neeche wale hisse mein kam checks jodta hai.
- `saved` har fraud ko uske amount se tolta hai, recall nahi.

> **Note:** Bank ko accuracy se zyada in numbers ki parwah hai, kyunki asli seema staff ka samay hai. Jo model upar ke scores theek lagaata hai wo us model se zyada kaam ka hai jo aasaan, chhote scores par sahi hai.

## Hal tak pahuncho

### Example 1: ek vyast din aur ek shaant din

Budget 2 hai. Monday ke scores 0.9 (fraud), 0.8 (sahi), 0.7 (fraud) hain aur Tuesday ka sirf 0.2 (fraud). Teen transfer check hote hain, jinme do fraud hain: precision 2 / 3 aur recall 2 / 3.

**Kyun ye example?** Shaant din do mein se ek hi check use karta hai, isliye 4 se divide karna 0.5 deta, jo galat hai.

### Brute force

Har transfer ke liye us din ke usse pehle wale gino. 30,000 rows par ye 900 million comparisons hain.

### Optimal

`np.lexsort` mein din main key ho aur negative score doosri, to har din ek block ban jaata hai, sabse achha pehle, aur barabar scores index ke kram mein rehte hain. Har block ki pehli row par nishaan lagao; un jagahon ka running maximum har row ko batata hai ki uska block kahan shuru hua. Jagah minus shuruaat rank hai, aur `budget` se chhote rank check hote hain.

## Code likho

Input padho, `checked_by_team` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ghatta kram paane ke liye badhte sort ko ulta kar dena. Isse barabar scores bhi ulte ho jaate hain, aur galat row check hoti hai.

**Blocks mein sort karo, har block mein rank lo, aur saare blocks ek saath kaato.**
