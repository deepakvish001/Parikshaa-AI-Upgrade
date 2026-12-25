## Samasya

**Zyada se zyada W tankers aise baanto ki kamaai minus pipe fees sabse badi ho.**

```text
Input     Output
2 4       10
3 1 2 5
1 1 3 2
```

Dono kheton ko do-do tankers milte hain: pehle se 7 aur doosre se 3, kul 10.

## Samasya samjho

- Har khet blocks me kamata hai jinke rate kabhi badhte nahi.
- Fee tabhi lagti hai jab khet ko paani mile.
- Kuch tankers bach bhi sakte hain.

> **Note:** Fees na hoti to rate wala greedy chal jaata. Fee ise knapsack banati hai.

## Hal tak pahuncho

### Example 1: ek akela khet

Khet 4, 4, 1 kamata hai aur fee 3 hai. 1, 2, 3 tankers par net 1, 5, 6 hai, aur kuch na dene par 0. 0 se 1 ka step 1 se 2 ke step se chhota hai, to 0 ke saath curve concave nahi.

**Kyun ye example?** Isse theek pata chalta hai ki concavity kahan tootti hai.

### Brute force

Har khet aur total ke liye har tanker count try karo: O(m W²), lagbhag 500 million steps.

### Optimal

Best totals ki ek row rakho. Naye khet ko ya to kuch nahi (purani row copy) ya d ≥ 1 tankers milte hain, jisse d ki concave value milti hai, khet ke size tak. Concave gain ke liye x badhne par best purana total y kabhi peeche nahi jaata. To beech ka x solve karo, phir dono halves chhoti y range ke saath.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tankers-across-fields-pipe-fee-run]]

Time complexity O(m · W log W) hai aur extra space O(W) hai.

Aam galti: "kuch nahi" ko concave search ke andar daalna.

**Fixed cost zero par concavity todti hai, isliye zero ko alag sambhalo.**
