## Samasya

**Ek cable aise kaato ki dono network me pump room ho aur unke load ka farak sabse kam ho.**

```text
Input       Output
5           3 2
4 2 3 6 1
1 0 0 0 1
1 2
2 3
3 4
4 5
```

Har cable ke neeche wale sire ka load 12, 10, 7 aur 1 hai. Farak 8, 4, 2 aur 14 hain. Chaaron cuts me joint 1 ek taraf aur joint 5 doosri taraf rehta hai, to cable 3 jeetti hai.

## Samasya samjho

- Cable numbers input ke kram me hain.
- Kisi taraf pump room na ho to cut mana hai, chahe balance kitna bhi achha ho.
- Doosri taraf ka load total minus neeche wali taraf ka load hai.

> **Note:** Pump wala niyam badal deta hai ki kaunsa cut jeetega, to sirf balance kaafi nahi.

## Hal tak pahuncho

### Example 1: balanced cut jo mana hai

Teen joints line me, loads 5, 1, 5 aur pumps joints 1 aur 2 par. Cable 1 kaatne par 5 aur 6, farak 1, aur dono taraf pump. Cable 2 kaatne par 6 aur 5, par joint 3 me pump nahi, to mana.

**Kyun ye example?** Dono cuts barabar balanced hain, phir bhi sirf ek allowed hai.

### Brute force

Har cable hatao, ek taraf chal kar total karo. 40000 joints par ye ek arab se zyada steps hain.

### Optimal

Joint 1 par root karo. Reverse breadth-first order me load aur pump count parent me jodo. Har cable ka neeche wala sira `x` lo. Cut allowed hai jab `rooms[x]` kam se kam 1 aur total se kam ho. Farak `abs(total - 2 * heavy[x])` hai. Pehla sabse chhota rakho.

## Code likho

Input padho, `bestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cut-one-cable-pumps-on-both-si-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf cut ke neeche pumps check karna aur joint 1 wali taraf bhool jana.

**Subtree sums ka ek pass kai numbers ek saath le ja sakta hai.**
