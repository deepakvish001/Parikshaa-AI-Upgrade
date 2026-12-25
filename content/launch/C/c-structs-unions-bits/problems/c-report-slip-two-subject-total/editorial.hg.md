## Samasya

**Roll number aur do marks ko ek value mein kaise jodte hain aur marks kaise add karte hain?**

```text
Input      Output
3          11 85
11 40 45   12 98
12 50 48   13 50
13 30 20   12
```

Teen slips se 40 + 45, 50 + 48 aur 30 + 20 milte hain, yaani 85, 98 aur 50. Doosra sabse bada hai, isliye aakhri line mein uska roll number 12 hai.

## Samasya samjho

- Input ki har line ek student hai, isliye wo `struct Student` type ka ek variable banti hai.
- Members ke naam theek `roll`, `maths` aur `science` hone chahiye, kyunki likha hua program inhe use karta hai.

> **Note:** program ek poore struct ko `best` mein seedhe `=` se copy bhi karta hai.

## Hal tak pahuncho

### Example 1: ek slip

Ek student lo jiska roll 21, Maths 300 aur Science 120 hai. Program inhe `s.roll`, `s.maths` aur `s.science` mein likhta hai. Phir wo `total(s)` call karta hai, jo dono marks dot se padhta hai aur 420 return karta hai. Print hui line `21 420` hai.

**Kyun ye example?** marks 255 se upar jaate hain, isliye members kaafi bade hone chahiye, aur `int` kaafi hai.

### Brute force

Teen alag variables aur do numbers lene wala function banao. Ek student ke liye chal jaata hai, par topper yaad rakhne ke liye har variable haath se copy karna padta hai, aur copies aapas mein bigad sakti hain.

### Optimal

Struct naam wale members se ek naya type banata hai. Use ek baar teen `int` members aur ant mein semicolon ke saath declare karo. Us type ka variable teeno values rakhta hai. Function ko poora struct milta hai aur wo `s.maths` aur `s.science` jodta hai. Program sabse achhe student ko ek assignment se rakh leta hai, kyunki struct assign karne par har member copy hota hai. Har student par ek hi step lagta hai.

## Code likho

Input padho, `total` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: roll number ke liye `short` jaisa chhota type lena; 100000 usme nahi aata aur koi aur number nikalta hai.

**Struct ek cheez ki values ko ek variable mein rakhta hai.**
