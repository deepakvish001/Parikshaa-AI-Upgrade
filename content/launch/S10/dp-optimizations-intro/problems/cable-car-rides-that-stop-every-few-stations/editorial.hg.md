## Samasya

**Station 1 se station n tak ke trips gino.**

```text
Input   Output
6       4
1 3
2 2
1 1
2 5
1 1
```

Station 1 se car 2, 3 aur 4 par rukti hai. Station 2 se 4 aur 6, station 3 se 4, aur station 4 se 6 jaate hain. Station 6 tak chaar alag trips pahunchte hain, aur station 5 tak koi nahi.

## Samasya samjho

- `s[i]` station i ki car ka step hai, aur `m[i]` stops ki sabse badi ginti.
- Sirf stop par utar sakte ho, phir us station ki car lete ho.
- Station `n` ke upar koi stop nahi hota.

> **Note:** Trip un stations se pehchaana jaata hai jahan tum utarte ho, to har raasta ek baar ginta hai.

## Hal tak pahuncho

### Example 1: do steps saath saath

5 stations lo. Station 1 ka step 2 aur 2 stops hain, to wo stations 3 aur 5 ko 1 deta hai. Station 3 ka step 1 aur 2 stops hain, to wo stations 4 aur 5 ko 1 deta hai. Station 4 ka step 1 hai, wo station 5 ko 1 deta hai. Station 5 ko 1 + 1 + 1 = 3 milta hai.

**Kyun ye example?** Step 2 ke stops station 4 ko chhod dete hain, isliye dono steps alag rakhne padte hain.

### Brute force

Har station ke tareeke uski car ke har stop me jodo. Har step 1 ho to ye karib n²/2 = 1.2 · 10^9 jod hain.

### Optimal

Ek limit chuno, yahan 80. Bade step wali car ke zyada se zyada n / 80 stops hote hain, unhe ek ek karke jodo. Limit tak ke har step ka ek difference array rakho. `i + s` par tareeke jodo aur `i + (last + 1) · s` par ghatao, jahan last asli stops ki ginti hai. Station i par pahunch kar step s ki chalti value uski apni entry plus `i − s` wali value hai. Yaani ek hi array me s alag chains chalti hain. Station i ke tareeke direct jod plus saare chhote steps ki values hain.

## Code likho

Input padho, `countTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-car-rides-that-stop-ever-run]]

Time complexity O(n · √n) hai aur extra space O(n · √n) hai.

Aam galti: saare chhote steps ke liye ek hi difference array. Tab step 3 ki ride beech ke stations par bhi utarti hai. Ghatane ke baad modulus jodna bhi mat bhoolo.

**Step ke size se baanto: bahut stops ko lazy trick chahiye, kam stops ko kuch nahi.**
