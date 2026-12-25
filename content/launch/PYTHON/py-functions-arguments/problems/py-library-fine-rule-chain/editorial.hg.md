## Samasya

**Functions ki list ko ek number par ek ke baad ek kaise chalayein?**

```text
Input      Output
2          30
add 5      10
double 0
2
10 2 1 2
10 0
```

Pehli query mein rules add 5 aur phir double hain, to 10 se 15 aur phir 30 banta hai. Doosri query ki list khaali hai, isliye 10 rehta hai.

## Samasya samjho

- `rules` ka har item ek function hai jo ek number leta hai aur ek number deta hai.
- List ka order answer badal deta hai.

> **Note:** tumhe kabhi jaanne ki zaroorat nahi ki rule andar kya karta hai.

## Hal tak pahuncho

### Example 1: do rules, do order

Fine 4 lo, rules add 3 aur double. List ke order mein pehli call 7 deti hai aur doosri 14. Dono rules ulte kar do to double se 8 aur add se 11 aata hai. Wahi functions alag result dete hain kyunki har ek pichhle ke return par kaam karta hai.

**Kyun ye example?** isse dikhta hai ki order maayne rakhta hai aur result aage le jaana padta hai.

### Brute force

Har rule ko word ki tarah rakh kar `if` branches se hisaab chun sakte ho. Kaam utna hi hai, par har naye rule ko nayi branch chahiye, aur yahan function ko koi word milta hi nahi, sirf bane banaye functions milte hain.

### Optimal

Function ek aam value hai. Use list mein rakh sakte hain, loop mein nikaal sakte hain, aur `rule(fine)` use call karta hai. To fine ke liye ek variable rakho aur har baar use current rule ke result se badlo. List khatam ho to use return karo. Khaali list loop mein jaati hi nahi, to fine bina badle wapas aata hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total m) hai aur extra space O(1) hai.

Aam galti: har rule ko asli fine par call karna, jisse sirf aakhri rule ka asar bachta hai.

**Function ko kisi bhi value ki tarah idhar udhar de sakte ho, aur brackets use chalate hain.**
