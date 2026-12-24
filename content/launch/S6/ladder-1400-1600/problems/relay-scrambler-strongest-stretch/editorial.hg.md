## Samasya

**Har tower ke liye upar jaate zyada se zyada L links ka sabse bada XOR nikalo.**

```text
Input   Output
5 2     5 7 6 4
1 5
2 2
3 4
1 4
```

Root values 0, 5, 7, 3 aur 4 hain. Tower 4, towers 3 aur 2 ke saath jud sakta hai: 3 XOR 7 = 4 aur 3 XOR 5 = 6, to jawab 6 hai.

## Samasya samjho

- Stretch `v` se shuru hota hai aur sirf upar jaata hai.
- Usme kam se kam ek link hai, to wo khaali nahi hota.
- Lamba stretch hamesha behtar nahi, kyunki XOR value ghata bhi sakta hai.

> **Note:** `x[v]` tower 1 se XOR ho to ancestor `u` tak ka stretch `x[v] XOR x[u]` hai.

## Hal tak pahuncho

### Example 1: ek line jisme window matter karti hai

Numbers 8, 1, 2 wali line lo aur L = 2. Root values 0, 8, 9, 11 hain. Tower 4 ke allowed ancestors 3 aur 2 hain: 11 XOR 9 = 2 aur 11 XOR 8 = 3. Jawab 3 hai, jabki main station tak jaane par 11 milta.

**Kyun ye example?** Limit best partner ko hata deti hai, to purane ancestors structure se nikalne chahiye.

### Brute force

Har tower se zyada se zyada L links upar chalo. Lambi line aur bade L par ye ek billion se zyada steps hain.

### Optimal

Tree par depth first chalo aur allowed ancestors ki root values ka binary trie rakho. Depth `d` par `v` me ghuste waqt parent jodo aur depth `d - L - 1` wala ancestor hatao. `x[v]` se query karo, jahan koi value bachi ho wahan ulta bit lo, isliye counts chahiye. Bahar aate waqt dono badlaav undo karo. Har step 20 bits ka hai. Tree 50000 gehra ho sakta hai, isliye apna stack rakho.

## Code likho

Input padho, `bestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relay-scrambler-strongest-stre-run]]

Time complexity O(n · 20) hai aur extra space O(n · 20) hai.

Aam galti: wapas aate waqt hataya ancestor vaapas na daalna, ya window me ek ancestor zyada rakhna.

**Counts wala trie current root path par window ban sakta hai.**
