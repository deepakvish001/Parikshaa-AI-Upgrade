## Samasya

**Sate hue tukdon ke wo jode gino jahan daayein ka XOR baayein ke XOR se bada ho.**

```text
Input   Output
3       2
1 2 3
```

Sample 1 me sirf `1 | 2` aur `2 | 3` me daayan tukda bada hai; baaki do choices barabar hain.

## Samasya samjho

- Dono tukde sate hain, to cut point saajha hai.
- Wo patti me kahin bhi khatam ho sakte hain.
- Karib `n³/6` choices hain.

> **Note:** Ginti ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: teen prefixes

Prefixes 2, 7, 4 ko bahar ka shuru, cut aur bahar ka ant maano. Baayan shade 2 ^ 7 = 5 aur daayan 7 ^ 4 = 3 hai. Sire 2 aur 4 pehli baar bit 2 par alag hain. Cut 7 me bit 2 set hai, shuruaat 2 me nahi, to baayan shade bada hai.

**Kyun ye example?** Teesra prefix sirf ek bit ke zariye maayne rakhta hai.

### Brute force

Saare triples aazmao. 50000 tiles me karib 2·10^13 hain.

### Optimal

Prefixes `P` ke saath choice teen points `l < m ≤ r` hai: baayan `P[l] ^ P[m]`, daayan `P[m] ^ P[r]`. Inka XOR `P[l] ^ P[r]` hai, to ye uske top bit `h` par pehli baar alag hote hain. Daayan tab bada hai jab uska bit `h` 1 ho, yaani `P[m]` aur `P[l]` bit `h` par same hon. Aise `l` aur `r` `h` se upar same aur `h` par alag hote hain. To har `h` ke liye upar ke barabar bits wale groups index ke kram me lo. `r` dekhte waqt doosri side ka har pehle wala `l`, `l` aur `r` ke beech apne bit value wale prefixes ki ginti jodta hai. Chalti ginti ke array se ye `count × upto[r] - summed` hai. Phir agle round ke liye har group ko bit `h` se baanto.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:onam-flower-strip-brighter-rig-run]]

Time complexity O(30·n) hai aur extra space O(30·n) hai.

Aam galti: cut ko sirf usi group ke prefixes me se ginna.

**Do XOR ko us sabse upar wale bit par milao jahan wo alag hain.**
