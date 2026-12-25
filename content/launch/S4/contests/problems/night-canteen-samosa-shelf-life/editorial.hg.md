## Samasya

**Sabse chhota roz ka batch batao jisme kisi din kami na ho, jab samosa s din chalta hai.**

```text
Input       Output
5 2         4
1 4 7 0 2
```

c = 4 par shelf par din 2 aur din 3 ko 3 purane samose hote hain, aur har demand poori hoti hai. c = 3 par din 3 ko 7 chahiye par shelf par sirf 4 hain.

## Samasya samjho

- Har subah wahi c judta hai, shaant dinon me bhi.
- Din j ka samosa din i ko tabhi bik sakta hai jab i - j < s.
- Purana pehle bechne se sabse kam barbadi hoti hai, to koi faisla lena hi nahi.

> **Note:** Bada batch kabhi nuksaan nahi karta, to chalne wale jawab ek lagatar range hain.

## Hal tak pahuncho

### Example 1: stock busy din tak jaata hai

s = 2, demand 0, 5, 3 aur c = 3 lo. Din 1 par kuch nahi bikta. Din 2 par shelf me 6 hain, 5 bikte hain aur din 2 ka 1 bachta hai. Din 3 par wo 1 aur 3 naye: demand 3 ke liye 4. To c = 3 chalta hai. c = 2 par din 2 ko sirf 4 milte hain, to fail.

**Kyun ye example?** Din 2 ko din 1 ke bache samose chahiye, aur wo abhi taaze hain.

### Brute force

c = 0, 1, 2, ... try karo aur har batch din ke saath rakho. Jawab 10 million ho sakta hai, aur har try me n guna s tak kaam.

### Optimal

c par 0 se sabse badi demand tak binary search karo, jo hamesha chalti hai. Ek c test karne ke liye samosos ko talne ke kram me number do: din i ke baad numbers i·c tak hote hain. Purana pehle bikta hai, to bike hue hamesha aage ka hissa hain, to ek pointer kaafi hai. Din i par (i - s)·c tak ke samose baasi hain, to pointer ko kam se kam wahan le jao, phir d[i] jodo. Pointer i·c paar kare to shelf kam pad gayi. Har test O(n) hai.

## Code likho

Input padho, `smallestBatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-canteen-samosa-shelf-lif-run]]

Time complexity O(n log D), D is the largest demand hai aur extra space O(n) hai.

Aam galti: har s dinon ki demand ko s batches me fit karne ko kehna, aur bhool jaana ki pehle ke samose un dinon ki shuruaat me taaze hain.

**Purana-pehle wala stock number line par do counters bas hai.**
