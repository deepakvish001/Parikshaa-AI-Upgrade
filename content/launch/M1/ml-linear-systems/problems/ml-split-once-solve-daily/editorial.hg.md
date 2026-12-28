## Samasya

**Table par mushkil kaam ek baar karo, use teen hisson mein rakho, aur har din ki readings ke liye yahi hisse kaam mein lo.**

```text
Input   Output
1       1 0 2
3 2     2.000000 4.000000 2.000000
1 3 2   0.500000 1.000000 1.000000
2 4 2   0.500000 -1.000000 3.000000
1 1 3   1.000000 2.000000
6 1     1.000000 -1.000000
8 2     1.000000 1.000000
5 4
```

Row 1 aage hai kyunki 2 sabse bada pehla number hai. Agle column mein sizes barabar hain, isliye upar wali row rehti hai, aur kram 1, 0, 2 hai.

## Samasya samjho

- `order[i]` us purani row ka naam hai jo ab jagah `i` par khadi hai.
- `L` mein multipliers hain, `U` mein rows ka bacha hua hissa.
- Koi multiplier size mein 1 se bada nahi, kyunki sabse bada number aage hota hai.

> **Note:** Libraries dono hisse ek hi table mein rakhti hain, jaise hamara output: `L` ke ones ko jagah nahi chahiye.

## Hal tak pahuncho

### Example 1: do nishaan, ek din

Rows 1, 3 aur 2, 4, readings 5 aur 6. Row 1 aage hai, isliye kram 1, 0. 1, 3 se 2, 4 ka aadha ghatta hai: `U` hai 2, 4 aur 0, 1, aur `L` 0.5 rakhta hai. Naye kram mein readings 6, 5 hain. Neeche: 5 minus 3 yaani 2. Upar: doosra khisakna 2, pehla (6 minus 8) / 2, yaani minus 1.

**Kyun ye example?** Isme kram, neeche ka safar aur upar ka safar whole numbers ke saath dikhta hai.

### Brute force

Har din poori table se shuru karo. 150 nishaan aur 180 dinon par wahi column ka kaam 180 baar hota hai.

### Optimal

Columns hamesha ki tarah saaf karo, par har multiplier wahan likho jahan uska zero aata. Swap poori row ko le jaata hai, usme likhe multipliers ke saath. Dinon ke liye `B` ki rows `order` se lo, `L` ke saath neeche aur `U` ke saath upar chalo, saare din ek hi array mein.

## Code likho

Input padho, `split` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + k n^2) hai aur extra space O(n^2 + n k) hai.

Aam galti: Rows ka sirf wo hissa badalna jo abhi saaf nahi hua. Tab `L` aur `U` ka product nayi kram wali table nahi rehta.

**Kiya hua kaam likh lo, to use dobara kabhi nahi karna padta.**
