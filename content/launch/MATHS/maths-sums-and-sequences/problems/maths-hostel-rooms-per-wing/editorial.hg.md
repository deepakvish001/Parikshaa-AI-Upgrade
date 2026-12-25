## Samasya

**Jab har wing ko apne kamre chahiye, tab kamre aur khaali bed gino.**

```text
Input       Output
4 10        7 5
9 19 29 8
```

10 wale kamron me 9, 19, 29 aur 8 students wali wings ko 1, 2, 3 aur 1 kamre chahiye. Kul 7 kamre aur 65 students ke liye 70 bed.

## Samasya samjho

- `a_i` ek wing ke students hain aur `k` ek kamre ke bed.
- 0 students wali wing koi kamra nahi kholti.
- Doosra number sirf khule kamron ke bed ginta hai.

> **Note:** Rounding har wing ke liye alag karni hai. Pehle saare students jodne se kamre kam aate hain.

## Hal tak pahuncho

### Example 1: do wings aur teen wale kamre

3 wale kamre aur 4 aur 2 students wali wings lo. Pehli wing ko 2 kamre aur doosri ko 1, yaani 3 kamre. 6 students ke liye 9 bed hain, to 3 khaali hain. Pehle jodte to 6 / 3 = 2 kamre aate, jo galat hai.

**Kyun ye example?** Isse dikhta hai ki share karne se jawab badal jaata hai, aur dono wings me bed khaali bachte hain.

### Brute force

Har wing ke liye ek ek kamra kholo. 10^9 students wali wings aur 1 bed wale kamron me 5 * 10^13 steps lagte hain.

### Optimal

`x` students wali wing ko kam se kam `x / k` kamre chahiye, kyunki ek kamre me `k` aate hain. Kamre poore hi milte hain, to ceiling lo, `(x + k - 1) // k`. Itne kamre kaafi bhi hain. Koi kamra do wings me share nahi hota, to ceilings jodo. Khaali bed `rooms * k` minus saare students hain.

## Code likho

Input padho, `roomsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-rooms-per-wing-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: `x // k + 1` likhna. Jab `x`, `k` ka multiple ho, tab ek kamra zyada khulta hai, `x` 0 ho tab bhi.

**Poore numbers ke division ki ceiling: divisor se ek kam jodo, phir divide karo.**
