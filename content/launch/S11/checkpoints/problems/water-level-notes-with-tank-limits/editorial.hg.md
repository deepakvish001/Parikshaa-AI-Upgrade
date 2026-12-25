## Samasya

**Level differences ke har note ko accept ya reject karo, aur bache hue levels gino.**

```text
Input    Output
3 5      5
10 6 8   4
1 2 2    0
2 3 3    4
3 1 -4   4
1 3 5
2 2 0
```

Tanks 1 aur 2 me 2 ka farak hai, phir 2 aur 3 me 3 ka. To levels `a`, `a+2`, `a+5` hain aur limits 10, 6 aur 8. Isse `a` 0 se 3 tak hota hai, yaani 4 levels, aur aage ke notes ko is group me fit hona hai.

## Samasya samjho

- Group ke andar ke differences accept hue notes se fix hain.
- Aazadi bas har group ka ek number hai, to har member ke liye ginti same hai.
- Reject hua note koi nishaan nahi chhodta.

> **Note:** Do roots ka difference 3 billion tak ja sakta hai.

## Hal tak pahuncho

### Example 1: height 5 ke do tanks

Heights 5 aur 5 aur note `1 2 3` lo. Tank 1 `a` hai aur tank 2 `a+3`. Dono limits se `a` 0 se 2 tak, yaani 3 levels. Doosra note `1 2 1` pehle se takraata hai aur 0 print karta hai.

**Kyun ye example?** Isse reject ke dono kaaran dikhte hain: galat difference, ya khaali interval.

### Brute force

Har note ke baad levels ka har vector try karo. Billion tak ki heights par ye namumkin hai.

### Optimal

Union-find me `diff[v]`, `v` ka level minus uske parent ka level hai, jo compression ke waqt raaste par jodte hain. Root `[low, high]` rakhta hai, uske apne level ki wo values jo saare members ko tank ke andar rakhti hain. Ek hi group ka note tabhi sach hai jab `diff[y] - diff[x] = d`. Roots `a` aur `b` wale do groups me note `b` ka level `a` ke level plus `shift = diff[x] + d - diff[y]` par fix karta hai. To `[low[a], high[a]]` ko `[low[b] - shift, high[b] - shift]` se intersect karo. Khaali ho to reject. Warna size se jodo aur intersection rakho.

## Code likho

Input padho, `checkNotes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-level-notes-with-tank-li-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: Limits sirf note ke do tanks ke liye check karna.

**Fix differences poore group ko ek unknown bana dete hain, aur uski limits ko ek interval.**
