## Samasya

**Sabse kam square slabs batao jinka area jodkar theek `n` ho.**

```text
Input   Output
6       3
```

Area 6 ke liye slabs 4, 1 aur 1 chalte hain. Squares ka koi jodi 6 nahi deti aur 6 square nahi, to 3 sabse kam hai.

## Samasya samjho

- Side `s` wala slab `s*s` square feet dhakta hai.
- Koi bhi size kai baar le sakte ho.
- Sirf total area ginta hai, slabs farsh par kaise rakhe hain wo nahi.

> **Note:** Ye coin change problem hai jisme coins square numbers hain.

## Hal tak pahuncho

### Example 1: greedy ka jaal

Area 12 lo. Sabse bada slab 9 lene par 3 bachta hai, jiske liye 1 ke teen slabs lagte hain, yaani kul chaar. Par 4 teen baar lene se sirf teen slabs me 12 ban jaata hai. To sabse bada pehle lena safe nahi.

**Kyun ye example?** Isse dikhta hai ki aakhri jagah ke liye har size try karna padta hai, sirf sabse bada nahi.

### Brute force

Har fit hone wale slab ko pehle try karo aur baaki usi tarah, bina yaad rakhe, hal karo. Wahi chhote areas baar baar hal hote hain, to 50000 ke area par calls khatam hi nahi hoti.

### Optimal

`best[m]` ko area `m` ke liye sabse kam slabs maano. Koi ek slab aakhri hai, side `s` wala; baaki `m - s*s` ka best jawab hai. To `best[m]`, 1 aur sabse chhote `best[m - s*s]` ka jod hai. 1 se `n` tak bharo. Har area lagbhag `√m` slabs dekhta hai, kul 10000000 se kam steps.

## Code likho

Input padho, `minSlabs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fewest-perfect-squares-run]]

Time complexity O(n · √n) hai aur extra space O(n) hai.

Aam galti: baar baar sabse bada square chunna, jo area 12 ke liye 3 ki jagah 4 deta hai.

**Jab greedy choice galat ho sakti ho, to har aakhri step try karo aur chhote jawab dobara use karo.**
