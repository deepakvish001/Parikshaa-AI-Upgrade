## Samasya

**Poore room ke baare mein rule ho to pass hone wale rooms ki har row kaise rakhein?**

```text
Input       Output
1           asha 4 5
5 6         chand 4 1
asha 4 5
binu 2 9
chand 4 1
dev 3 2
esha 3 3
```

Room 4 mein asha aur chand ki 5 aur 1 late entries hain, total 6, jo limit 6 poori karta hai. Room 2 ka total 9 hai par resident ek hi hai. Room 3 ka jod 5 hai. Isliye sirf room 4 ki do rows apne purane order mein aati hain.

## Samasya samjho

- Rule room ke baare mein hai, output uske residents ke baare mein.
- Kisi register mein koi row na bache ye ho sakta hai, tab program `none` print karta hai.

> **Note:** akela resident kabhi nahi bulaya jaata, chahe kitna bhi late ho.

## Hal tak pahuncho

### Example 1: mile jule rooms

Limit 4 lo aur rows `(room 7, 1)`, `(room 9, 30)`, `(room 7, 3)`. Room 7 ki do rows hain aur total 4, to pass. Room 9 ki ek hi row hai, to 30 hone par bhi fail. Result mein pehli aur teesri row hai, usi order mein.

**Kyun ye example?** isme rule ke dono hisse check hote hain, aur rakhi gayi rows paas paas nahi hain.

### Brute force

Har row ke liye same room ki har row dekho, gino aur jodo, phir faisla karo. Karib `n * n` steps, aur ek hi room baar baar jodta hai.

### Optimal

Pandas har room se sawaal ek hi baar pooch sakta hai. `groupby("room").filter(fn)` har group par `fn` chalata hai aur True wale groups ki saari rows original order mein rakhta hai. Wo tumhara function group by group Python mein chalata hai, to bahut rooms ho to mask tez hai: `transform("size")` aur `transform("sum")` har row par room ki ginti aur total rakhte hain, aur `df[(count >= 2) & (total >= limit)]` wahi rows chunta hai.

## Code likho

Input padho, `rooms_to_call` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `df["late"] >= limit` se filter karna, jo ek resident ko akele dekhta hai aur saath bulaye jaane wale roommates ko gira deta hai.

**Rule group ka ho to poora group rakho ya poora hatao.**
