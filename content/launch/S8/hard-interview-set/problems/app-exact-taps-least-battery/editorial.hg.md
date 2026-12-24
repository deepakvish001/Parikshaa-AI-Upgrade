## Samasya

**Screen 1 se screen v tak theek k taps ki sabse kam battery nikalo.**

```text
Input    Output
3 3 10   33
1 2 5
2 1 1
2 3 4
```

Screen 3 ka raasta sirf screen 2 se hai. Das taps me 1 aur 2 ke beech chaar round trip aur phir 3 tak do taps: 24 + 9 = 33.

## Samasya samjho

- Button sirf ek direction me chalta hai.
- Theek `k` taps: pehle rukna allowed nahi.
- Total 10^15 tak ja sakta hai, isliye 64 bit chahiye.

> **Note:** Screens sirf 40 hain, par k ek billion hai. Kaam log k ke hisaab se badhna chahiye.

## Hal tak pahuncho

### Example 1: do screen ka loop aur ek exit

Buttons lo: 1 se 2 (kharch 2), 2 se 1 (kharch 3), 2 se 3 (kharch 1), aur k = 4. 1 tap ki table me yahi buttons hain. Square karne par 2 taps: 1 se 1 ka kharch 5 aur 1 se 3 ka 3. Dobara square se 4 taps: 1 se 3 = 2-tap wala 1 se 1 (5) plus 2-tap wala 1 se 3 (3), yani 8.

**Kyun ye example?** Isse dikhta hai ki do halves beech ki screen par kaise judte hain.

### Brute force

Har screen ka sabse sasta kharch rakho aur har tap par update karo. Ye k gune e kaam hai, billion taps ke liye bahut slow.

### Optimal

T[i][j] ko m taps me i se j ka sabse sasta raasta maano. 2m taps ka raasta m taps ke baad kisi beech ki screen se guzarta hai, to nayi value har beech screen ke liye T[i][mid] + T[mid][j] ka minimum hai. Buttons se shuru karke baar baar square karo. k ka bit 1 ho to wo table screen 1 ke kharch me jodo. Iske liye ek hi row chahiye.

## Code likho

Input padho, `cheapestTaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:app-exact-taps-least-battery-run]]

Time complexity O(v^3 · log k) hai aur extra space O(v^2) hai.

Aam galti: diagonal par 0 rakhna. Isse robot free me ruk sakta hai aur "at most k" hal ho jaata hai.

**Theek K steps aur K bahut bada ho to table ki power nikalo.**
