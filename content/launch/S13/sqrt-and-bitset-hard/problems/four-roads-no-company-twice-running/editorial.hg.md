## Samasya

**Chaar roads ke wo loops gino jinme koi do padosi roads ek hi company ki na hon.**

```text
Input   Output
4 6 3   2
1 2 1
2 3 2
3 4 1
1 4 2
1 3 3
2 4 2
```

Chaar junctions ke beech saari chhe roads hon to teen loops hain. Loop 1-3-2-4 company 2 ko lagataar teen baar paisa deta hai, isliye 2 bachte hain.

## Samasya samjho

- Aamne-saamne ki roads ek company ki ho sakti hain; sirf padosi roads nahi.
- Aakhri road aur pehli road bhi padosi hain.
- Loop ek hi drive hai, shuruaat aur direction kuch bhi ho.

> **Note:** `m` zyada se zyada 40000 hai, par ek hi junction par ye saari roads ho sakti hain.

## Hal tak pahuncho

### Example 1: unhi ends ke beech do trips

Trips lo: A-x-B companies 1, 2 ke saath, phir A-y-B 2, 1 ke saath, aur A-z-B 1, 3 ke saath. Pairs 3 hain. Trips x aur z A par takraati hain. B par koi pair nahi takraata. To 2 loops achhe hain.

**Kyun ye example?** Trip ke andar ka niyam aur do trips ke beech ka niyam alag hain.

### Brute force

Har junction par roads ka har pair lena karib 800 million trips hai, jab ek junction par 40000 roads hon.

### Optimal

Har loop ko degree ke kram me uske sabse upar wale corner `u` aur uske saamne wale corner `w` par kaato. Achhi trip `u-v-w` me do alag companies hoti hain. Har `w` ke liye achhi trips ke pairs gino, same pehli company wale pairs ghatao, same aakhri company wale ghatao, aur dono same wale wapas jodo. Beech wale `v` par `u` se zyada roads nahi hain, isliye trips karib `m · √(2m)`, yaani 11 million ke paas hain.

## Code likho

Input padho, `tollLoops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:four-roads-no-company-twice-ru-run]]

Time complexity O(m · √m) hai aur extra space O(m + n · k²) hai.

Aam galti: jo pairs dono ends par takraate hain unhe wapas jodna bhool jaana.

**Ginti sabse vyast corner se karo, to koi junction baar baar beech me nahi aata.**
