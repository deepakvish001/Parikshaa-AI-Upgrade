## Samasya

**Har sawaal par un contracts me sabse sasta daam do jinke numbers waqt ke saath badhte hain.**

```text
Input      Output
5          150
1 100 10   190
3 5
2 5 20
1 90 20
3 5
```

Pehla jawab 150 hai. Badhotri us contract ko 195 ka banati hai aur naya contract 190 ka hai, to doosra jawab 190.

## Samasya samjho

- Badhotri sirf un contracts par lagti hai jo board par pehle se hain.
- Badhotri judti jaati hai, to purane contract par kai lag chuki ho sakti hain.
- Board par koi contract na ho to jawab `-1`.

> **Note:** Har contract ko ek ek karke badalna hi seedhe program ko slow banata hai.

## Hal tak pahuncho

### Example 1: purane contract ke saath ek naya

(10, 2) lagao. d = 1, e = 5 ki badhotri se wo (15, 3) ho gaya. (16, 2) lagao. 4 ghanton par purana 27 ka aur naya 24 ka hai.

**Kyun ye example?** Dono contracts ki history alag hai, phir bhi ek saanjha shift kaam karna chahiye.

### Brute force

List rakho, badhotri par har entry me `d` aur `e` jodo, aur sawaal par list scan karo. 20000 contracts aur 20000 sawaalon par 4·10^8 steps.

### Optimal

Maano `R` aur `F` ab tak ki kul badhotri hain. `R0` aur `F0` par laga contract baad me `(r + R - R0) h + f + F - F0` ka padta hai. Slope `r - R0` aur unchai `f - F0` wali line store karo. Ab har stored line ko ek hi extra `R h + F` chahiye, to sabse sasti stored line hi sabse sasta contract hai. Slopes kisi bhi kram me aati hain aur `h` kuch bhi ho sakta hai, isliye sawaalon ke sorted distinct `h` par Li Chao tree lagao.

## Code likho

Input padho, `cheapestQuotes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diesel-hike-hits-old-contracts-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: Badhotri baad wale contracts par bhi lagana, yaani nayi line ko shift kiye bina `R h + F` jodna.

**Jab ek badlav har maujood item par lage, to use global tag bana do aur naye aane walon ko peeche shift karo.**
