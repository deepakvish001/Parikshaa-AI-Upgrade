## Samasya

**Har maidan radius ke liye andar wale aur partly wale lamp discs gino.**

```text
Input     Output
4 3 0 0   2 2
3 4 1     3 1
0 0 2     1 1
6 0 2
1 1 1
4 6 2
```

Mandap se dooriyan 5, 0, 6 aur karib 1.41 hain. Radius 4 me sirf lamp 2 aur 4 fit hote hain: 0 + 2 aur 1.41 + 1, 4 se zyada nahi. Baaki do bhi maidan tak pahunchte hain.

## Samasya samjho

- `d` mandap se lamp ke centre ki doori hai.
- Disc inside tab hai jab `d + r ≤ R`.
- Dono discs ka point common tab hai jab `d ≤ R + r`, aur partly matlab ye ho par inside na ho.

> **Note:** `d²` integer hai aur 8·10^18 ke paas ja sakta hai, isliye ise 64-bit number me rakho.

## Hal tak pahuncho

### Example 1: ek doori jo poora number nahi

Mandap (0,0) se `r = 1` wala lamp (2,2) par: `d²` = 8, to `d` karib 2.83 aur `D` = 3 hai. Ye radius 4 se inside hai, aur radius 2 se maidan ko chhoota hai.

**Kyun ye example?** Exact doori kahin nahi aati, phir bhi dono thresholds exact hain.

### Brute force

Har radius ke liye har lamp check karo. Ye 225 million checks hain, bahut slow.

### Optimal

Integer `m` ke liye `d ≤ m` theek tab sach hai jab `D ≤ m`, jahan `D` upar round ki hui `d` hai. Inside ke liye `m = R − r` aur milne ke liye `m = R + r` rakho. To lamp `i` inside tab hai jab `D + r ≤ R`, aur maidan se milta hai jab `D − r ≤ R`. Har inside lamp milta bhi hai. Dono lists sort karo, har `R` par binary search karo, aur partly = milne wale minus inside. `D` integer square root se nikaalo aur ek step se theek karo.

## Code likho

Input padho, `lampRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-festival-lamp-rings-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: bade number ka decimal square root lena, ya doori ko neeche round karna.

**Har circle ko ek integer threshold banao, phir sort aur search karo.**
