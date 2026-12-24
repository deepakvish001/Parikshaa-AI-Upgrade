## Samasya

**Wo ek sudhaar batao jo `s` ko `t` bana de, ya kaho ki ek sudhaar kaafi nahi.**

```text
Input    Output
tomato   CHANGE
tomako
```

`tomato` aur `tomako` ke pehle chaar letters milte hain. Paanchvi jagah par `t` aur `k` alag hain, aur uske baad dono me `o` hai. Lambaai barabar hai, to ye badlav hai.

## Samasya samjho

- Sudhaar matlab ek letter badalna, jodna ya hatana.
- `ADD` aur `REMOVE` `s` ki taraf se dekhe jaate hain.
- Barabar shabdon ko kisi sudhaar ki zaroorat nahi.

> **Note:** Lambaai me 2 ya zyada ka antar ho to jawab hamesha `NO` hai.

## Hal tak pahuncho

### Example 1: beech me ek extra letter

`dal` aur `daal` lo. `d` aur `a` milte hain. Jagah 2 par `s` me `l` hai aur `t` me `a`. `t` ek letter lamba hai, to `t` ka wo `a` chhodo. Baaki dono taraf `l` hai, to jawab `ADD` hai.

**Kyun ye example?** Jude hue letter ke baad jagah-jagah milaane par bahut antar dikhte hain, jabki ek sudhaar kaafi hai.

### Brute force

`s` se ek sudhaar door har shabd banao aur `t` se milao. Har jagah par karib 53 shabd hain, har ek n lamba, to O(n^2) lagta hai aur 100000 letters par bahut slow hai.

### Optimal

Agar ek sudhaar chalta hai, to wo pehli alag jagah par ho sakta hai. Us jagah tak chalo. Phir lambaai ke hisaab se `s`, `t` ya dono me ek letter chhodo, aur dekho ki baaki hisse barabar hain.

## Code likho

Input padho, `fixTag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:price-tag-one-slip-fix-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: alag lambaai wale shabdon me alag jagahein ginna.

**Ek edit matlab ek antar theek karna aur uske baad baaki hissa barabar.**
