## Samasya

**s se theek k teer ke baad visitor kitne boards par ho sakta hai, gino.**

```text
Input   Output
4 4 4   1
1 2     2
2 3     1
3 1     0
2 4
1 1
1 2
1 3
4 5
```

Board 1 se 2, board 2 se 3 aur 4, board 3 se 1. 1, 2 aur 3 teer ke baad sets {2}, {3, 4} aur {1} hain.

## Samasya samjho

- Theek k, zyada se zyada k nahi.
- Bina teer wala board raasta khatam karta hai, to wo set se nikal jaata hai.
- k kisi bhi loop se bahut bada hai.

> **Note:** k teer ke baad ka set sirf k - 1 wale set par depend karta hai, isliye bade jumps pehle se ban sakte hain.

## Hal tak pahuncho

### Example 1: bahar ke raaste wala do ka ring

Teer 1-2, 2-1 aur 2-3 lo. Board 1 se 1 teer ke baad 2 par, 2 teer ke baad 1 ya 3 par, 3 teer ke baad phir 2 par, aur 4 ke baad 1 ya 3 par.

**Kyun ye example?** Sets do states ke beech jhoolte hain, isliye k ka even-odd maayne rakhta hai.

### Brute force

Ek ek teer chalo aur dobara aane wala set dekho. Kai prime lambai wale rings me sets karib 10^16 teer ke baad hi dohraate hain.

### Optimal

Har board ke liye theek 2^b teer me pahunch wala set rakho. 2^(b+1) wali row, level b ki row ke boards ki level b rows ka OR hai. 60 levels me se k ke 1 bits wale s wale set par lagao. Bitsets har OR ko paanch word operations banate hain.

## Code likho

Input padho, `afterArrows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:arrow-signboards-after-many-tu-run]]

Time complexity O((60 · n + 60 · q) · n · n / 64) at most hai aur extra space O(60 · n² / 64) hai.

Aam galti: maan lena ki sets har n teer par dohraate hain. Alag rings bahut lambe period banate hain.

**Yes-no matrices ki fast power hoti hai, aur bitset row kaam ko 64 se baant deti hai.**
