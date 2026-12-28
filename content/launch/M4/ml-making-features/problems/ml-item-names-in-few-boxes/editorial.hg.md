## Samasya

**Har sale line ko uske naam se chune hue dabbe mein daalo, aur har basket ke naam kitne aam hain ye jodo.**

```text
Input                  Output
1                      0.000000 0.000000 -4.000000 1.000000
4 5 2 3                -1.000000 4.000000 0.000000 0.500000
dal dal atta tel
dal dal oil atta tel
0 0 0 1 1
2 3 1 4 1
```

`dal` ki dono lines aur `oil` ki line basket 0 ke dabba 2 mein girti hain, do minus ke saath aur ek plus ke saath, isliye cell mein -2 - 3 + 1 = -4 hai.

## Samasya samjho

- Table ki chaudai sirf `k` par hai, is par kabhi nahi ki kitne naam hain.
- Aakhri column naam ka har letter dekhta hai; dabbe sirf $h$ dekhte hain.
- `seen` purana data hai. Nayi lines se koi naam zyada aam nahi hota.

> **Note:** Ek dabbe mein do naam aana yahan galti nahi hai. Ye tay chaudai ki keemat hai, aur zyada dabbon se ye kam hota hai.

## Hal tak pahuncho

### Example 1: ek bahut chhoti basket

k = 2 lo, aur purane naam gur, gur, oil aur dal. Basket mein gur 2, gur 1 aur oil 4 hai. gur 371 hai: dabba 1, minus. oil 866 hai: dabba 0, minus. Dabbe -4 aur -3 hain, aur aakhri column 0.5 + 0.5 + 0.25 = 1.25.

**Kyun ye example?** Isme ek item dohraya gaya hai, isliye khoya hua jod turant dikh jaata hai.

### Brute force

Har basket ke liye saari lines phir se padho aur har naam ko purani list mein gino. 15,000 lines aur 15,000 purane naam par sirf ginti hi 225 million comparisons hai.

### Optimal

Har line ka ek $h$ rakho aur saari lines ko ek saath ek letter aage badhao, jo naam khatam ho gaya use waisa hi chhodo. Phir `np.add.at` se har line ko uske cell mein jodo. Aakhri column ke liye har naam ko base 27 mein number likho, purane naam `np.unique` se gino, aur naye naam sorted search se dhoondho.

## Code likho

Input padho, `fill_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((N + T) log T + n · k) hai aur extra space O(N + T + n · k) hai.

Aam galti: `table[basket, box] += value` likhna. NumPy pehle saare cells padhta hai aur baad mein likhta hai, isliye ek cell ki do lines mein se ek hi bachti hai.

**Naam dabba chunta hai, aur har ek line judni chahiye.**
