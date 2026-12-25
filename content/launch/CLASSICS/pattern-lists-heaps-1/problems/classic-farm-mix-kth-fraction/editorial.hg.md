## Samasya

**Chhote can size upar aur bade neeche wale fractions me se k-va sabse chhota dhoondho.**

```text
Input     Output
4 3       2 5
1 2 3 5
```

Chhe ghol kram me 1/5, 1/3, 2/5, 1/2, 3/5 aur 2/3 hain. Teesra 2/5 hai, to hum 2 aur 5 print karte hain.

## Samasya samjho

- List sorted hai aur 1 se shuru hoti hai; baaki primes hain, to koi do fractions barabar nahi.
- Oil can hamesha list me pehle aane wala hota hai.
- Jode karib 12000000 tak ho sakte hain, par k zyada se zyada 200000 hai.

> **Note:** Oil can fix ho to bada paani can halka ghol deta hai. Isliye har oil can ki apni sorted row hai, aur row sabse bade paani can se shuru hoti hai.

## Hal tak pahuncho

### Example 1: chaar can, ek baad wali jagah

Can 1, 3, 7, 11 lo. Heap 1/11, 3/11 aur 7/11 se shuru hota hai. 1/11 nikaalo aur 1/7 daalo. 1/7 nikaalo aur 1/3 daalo. Ab top 3/11 hai, to k = 3 par jawab 3 aur 11 hai.

**Kyun ye example?** Teesra ghol pehle do se alag row se aata hai, to ek row kaafi nahi.

### Brute force

Saare n(n-1)/2 fractions banao aur sort karo. 5000 can par ye karib 12500000 fractions hain, jo sirf pehle 200000 me se ek padhne ke liye bahut zyada time aur memory hai.

### Optimal

n sorted rows socho. Min-heap har row ka agla bina use hua fraction rakhta hai. k - 1 baar sabse chhota pop karo; har pop ke baad usi row ka agla push karo. Tab top hi k-va hai. Sirf zyada se zyada n entries wala heap store hota hai.

## Code likho

Input padho, `kthFraction` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-farm-mix-kth-fraction-run]]

Time complexity O((n + k) log n) hai aur extra space O(n) hai.

Aam galti: row ko jaldi rok dena, jisse padosi can ka joda heap me kabhi nahi aata. Aur chhote floating type se compare karna: bade primes ke fractions decimal ke bahut baad alag hote hain.

**Kai sorted rows aur sabme k-vi value matlab har row ki ek entry wala heap.**
