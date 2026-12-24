## Samasya

**Bina ek hi natak lagataar do baar dikhaye theatre zyada se zyada kitne ticket bech sakta hai.**

```text
Input       Output
5           27
5 8 6 7 3
2 1 4 2 6
```

Best plan drama, comedy, drama, comedy, drama hai: 2 + 8 + 4 + 7 + 6 = 27. Padosi shaamon par koi natak repeat nahi hota.

## Samasya samjho

- `comedy[i]` aur `drama[i]` shaam `i` ke ticket hain.
- Band shaam me kuch nahi bikta, aur agli shaam koi bhi natak chal sakta hai.
- Jawab sirf ek total hai, plan nahi.

> **Note:** Aaj ka niyam sirf pichhli shaam dekhta hai. Isliye poori history nahi chahiye, bas teen me se kya hua tha.

## Hal tak pahuncho

### Example 1: lalach wali pehli shaam

Comedy 10 phir 100, aur drama 9 phir 1 lo. Pehle comedy dikhao to 10 aur 1 milkar 11. Pehle drama dikhao to 9 aur 100 milkar 109.

**Kyun ye example?** Aaj bada number chunna theek lagta hai, par kal ki bahut badi shaam ruk jaati hai. Isse dikhta hai ki har state rakhni padti hai.

### Brute force

Har shaam band, comedy aur drama teeno aazmao. Ye 3 ki power n plans hain, 100000 shaamon ke liye namumkin.

### Optimal

`off`, `com` aur `dra` rakho: ab tak ka best total jab pichhli shaam band, comedy ya drama thi. Aaj `com`, `comedy[i]` aur kal ke `off` aur `dra` me se bade ka jod hai. `dra` bhi aise hi banta hai, aur `off` teeno ka best hai. Sab 0 se shuru karo aur ant me sabse bada print karo.

## Code likho

Input padho, `bestSeason` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-plays-never-twice-running-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle `com` update karna aur phir nayi value se `dra` nikalna. Teeno kal ke values se nikalo.

**Jab niyam sirf ek kadam peeche dekhta hai, to har pichhle choice ka ek variable kaafi hai.**
