## Samasya

**Stops ke kram me, do ya zyada numbers ke har alag sequence ko list karo jo kabhi neeche na jaaye.**

```text
Input   Output
3       3 5
3 5 5   3 5 5
        5 5
```

3 5 5 me tum 3 ke saath ek 5 le sakte ho, 3 ke saath dono 5, ya sirf dono 5. Isse teen alag sequences bante hain.

## Samasya samjho

- Stops ka kram wahi rehna chahiye; tum sirf stops chhod sakte ho.
- Barabar numbers saath chal sakte hain, girna allowed nahi.
- Sequences unke numbers se compare hote hain, stops se nahi.

> **Note:** Array sort karne se stops ka kram toot jaata hai, isliye barabar padosi chhodne wali aam trick yahan nahi chalti.

## Hal tak pahuncho

### Example 1: ek door wala repeat

2 4 3 4 lo. 2 se shuru karo. Agla value 4, 3, ya phir 4 ho sakta hai, par doosra 4 is depth par pehle hi use ho chuka hai, to chhod do. 2 4 ke andar baad wala 4 jod sakte hain, jisse 2 4 4 banta hai. 2 3 ke andar 4 jodne se 2 3 4 banta hai.

**Kyun ye example?** Dono 4 ek dusre ke bagal me nahi hain, isliye har depth ka set hi ye repeat pakadta hai.

### Brute force

Positions ke saare 2^n groups banao, jo kabhi girte nahi unhe rakho, aur set se repeats hatao. 15 numbers ke liye chalta hai, par poori rows store aur compare karna zaroorat se kahin mehenga hai.

### Optimal

Ek start index se path ko ek ek value karke badhao. Ek depth par har value sirf ek baar, uski pehli possible jagah par try karo, kyunki wahi jagah baad ke liye sabse zyada stops chhodti hai. Isliye har call me used values ka naya set rakho. Path me kam se kam do numbers hon to use save karo.

## Code likho

Input padho, `listRising` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-never-falling-pick-run]]

Time complexity O(2^n · n) hai aur extra space O(n) besides the output hai.

Aam galti: sorted array ki tarah `a[i] == a[i-1]` se skip karna. 4 1 4 me dono 4 door hain aur dono same sequences shuru kar denge.

**Unsorted array me used values har depth par yaad rakho.**
