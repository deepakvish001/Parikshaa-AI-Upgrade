## Samasya

**Wo grid points gino jo `n` me se kam se kam n − 1 towers ki pahunch me hain.**

```text
Input     Output
3         5
10 5 2
12 5 2
30 30 1
```

Teesra tower pehle do se door hai. To sirf "tower 3 jhootha hai" wale case me points bachte hain, aur wo 5 hain.

## Samasya samjho

- Ek report tower ke aas paas diamond shape allow karti hai.
- Jhoothi report, agar hai, to koi bhi ek tower ho sakta hai.
- Saari reports maanne wala point ek hi baar gina jayega, har tower ke liye nahi.

> **Note:** u = X+Y aur v = X−Y me diamond axes ke parallel square ban jata hai.

## Hal tak pahuncho

### Example 1: ek line par do towers

Towers (0,0) with r = 1 aur (5,0) with r = 1 lo, to n = 2 hai aur ek report sach hona kaafi hai. Har diamond me 5 points hain aur wo milte nahi. Jawab 10 hai.

**Kyun ye example?** Isse dikhta hai ki alag alag jhoothe tower wale sets jodne padte hain.

### Brute force

Area ke har point ko har tower se check karo. Area me karib 10^17 points ho sakte hain, to ye namumkin hai.

### Optimal

Report ka matlab max(|u − u0|, |v − v0|) ≤ r hai, yaani u ki ek range aur v ki ek range. Common region har side ka sabse bada lower bound aur sabse chhota upper bound hai. Wo points gino jinme u aur v dono even ya dono odd hon. Tower i hatane par bound tabhi badalta hai jab wo i ne diya ho, to har side ke do best rakho. Jawab: sabka box, plus har i ke liye i ke bina wale box me jo zyada hai.

## Code likho

Input padho, `countSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:van-position-with-one-bad-towe-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: box ka har (u, v) pair ginna. Unme se aadhe grid points hain hi nahi.

**Manhattan distance me grid ko 45 degree ghumao aur parity ka dhyan rakho.**
