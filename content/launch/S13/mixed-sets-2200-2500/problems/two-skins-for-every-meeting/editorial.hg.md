## Samasya

**Totals se saari mulaqaton ka batwara dobara banao, even splits kam se kam rakhte hue.**

```text
Input     Output
4         1
2 3 5 2   .002
          2.10
          21.2
          020.
```

Total 12 hai, jo 6 mulaqaton ke liye sahi hai. Do numbers odd hain, 3 aur 5. To trader 2 aur 3 ke beech ek even split chahiye, aur wahi kaafi hai.

## Samasya samjho

- Koi bhi k traders apni mulaqaton me k(k-1) mashak baantte hain, to sabse chhote k numbers ka jod kam se kam itna hai.
- Odd number ko odd ginti ke even splits chahiye.
- Koi bhi best kitaab chalegi.

> **Note:** Jab pehli baat har k ke liye sahi ho aur total n(n-1) ho, to kitaab hamesha banti hai.

## Hal tak pahuncho

### Example 1: chaar barabar numbers

3, 3, 3, 3 lo. 1 ki jodi 2 se aur 3 ki 4 se. Round karke 2, 4, 2, 4 mashak, yaani 1, 2, 1, 2 jeet. Is ginti ki jeet wali table banti hai. Phir mulaqat 1-2 aur 3-4 even ho jaati hain: 2 even splits.

**Kyun ye example?** Saare numbers odd hain, to har trader kisi jodi me hai.

### Brute force

Har mulaqat ke 3 results hain. 10 traders ke liye hi ye 3^45 kitaabein hain.

### Optimal

Odd numbers ke aadhe to chahiye hi. Unhe sort karo aur padosiyon ki jodi banao. Bade ko 1 zyada aur chhote ko 1 kam do. Jo prefix jodi ko kaat-ta hai uska jod odd hai, to wo kam se kam k(k-1) + 1 tha aur ab bhi fit hai. Ab jeet ki table banao: sabse mazboot sabse kamzoron ko haraata hai aur baaki mazbooton se haarta hai. Agar chhota jodidar x bade y se jeeta, to y ki jeet zyada hain, isliye koi z hai jo y se haara aur x se jeeta. Triangle x, y, z ko ulta karo: koi total nahi badalta aur y, x se jeetta hai. Ab unki mulaqat even kar do.

## Code likho

Input padho, `splitSkins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-skins-for-every-meeting-run]]

Time complexity O(n^2 log n) hai aur extra space O(n^2) hai.

Aam galti: odd numbers ki jodi input ke kram me banana. Tab round kiye numbers kisi table me fit na hon, aisa ho sakta hai.

**Parity se bound nikaalo, phir padosiyon ko round karo taaki purani shart bachi rahe.**
