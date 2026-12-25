## Samasya

**Sabse kam cables batao jinse ring ke har span ko theek uski ginti mile.**

```text
Input       Output
5           6
0 3 1 4 2
```

Zarurat 0 se 3 tak badhti hai aur baad me 1 se 4 tak. Ye chhe cables share nahi ho sakti, aur har ghataav bhi inhi se cover ho jaata hai.

## Samasya samjho

- Cable padosi spans ke ek tukde par ek layer hai, poora ring bhi ho sakta hai.
- Zyada lagana mana hai, isliye chhota span apne paar jaane walon ko rokta hai.
- Jawab 32 bit se bada ho sakta hai.

> **Note:** Band loop ek cable gina jaata hai aur kahin se shuru nahi hota.

## Hal tak pahuncho

### Example 1: chhote se gaddhe wala ooncha ring

Zarurat 3, 2, 3, 3 lo. Sirf ek badhaav hai, 2 se 3, to badhaav ka sum 1 hai. Par span 1 ko ek ke upar ek 3 cables chahiye, to kam se kam 3 lagengi. Teen se kaam ho jaata hai: do band loops aur ek tukda spans 3, 4 aur 1 par.

**Kyun ye example?** Yahan faisla sabse badi zarurat karti hai, badhaav nahi.

### Brute force

Har cable har kram me try karo aur states yaad rakho. States n ki power jaisi badhti hain, isliye ye sirf bahut chhote ring par chalta hai.

### Optimal

Jab bhi ek span se agle par zarurat d badhti hai, wahan kam se kam d nayi cables shuru hoti hain. Isliye badhaav ka sum R chahiye hi. Sabse badi zarurat M bhi chahiye, kyunki har cable ek span ko zyada se zyada ek layer deti hai. Ab k = max(R, M) lo aur cables ko size k ke gol me number do. Har span lagataar a[i] numbers ki ek window leta hai. Agle span par jaate hue aage se numbers chhodo aur peeche se jodo. Isse utni hi cables shuru hoti hain jitna badhaav hai. Bache hue starts, k minus R, window ko ghumate hain taaki wo khud se mil jaye. Isliye k cables kaafi hain.

## Code likho

Input padho, `fewestCables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-road-spans-fewest-cables-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ring ko village 1 par kaat dena, jisse us village se guzarne wali cable do baar gini jaati hai.

**Jab do lower bound saaf dikhen, to saabit karne ki koshish karo ki bada wala mil jaata hai.**
