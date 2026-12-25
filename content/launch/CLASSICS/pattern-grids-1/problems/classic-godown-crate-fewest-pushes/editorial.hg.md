## Samasya

**Wo kam se kam pushes batao jo peti ko loading bay tak le jaayein.**

```text
Input   Output
3 4     2
T.B.
#...
##S#
```

Peti ko do cell left jaana hai. Harpal ghoom kar uske right side aa sakta hai, aur ek push ke baad wo phir se peti ke peeche hota hai, to 2 push kaafi hain.

## Samasya samjho

- Sirf push ki keemat hai. Chalna muft hai.
- Push ke liye do khaali cell chahiye: jis par Harpal khada ho aur jisme peti jaaye.
- Peti khud Harpal ka rasta rokti hai.

> **Note:** Ek hi peti wale cell par dobara aana kaam ka ho sakta hai, jab Harpal alag taraf se aaye.

## Hal tak pahuncho

### Example 1: ek chhoti seedhi gali jisme ghoomne ka rasta nahi

Ek row `#S.B.T` lo. Harpal peti se sat tak right chalta hai, use ek baar dhakelta hai, phir dobara, aur 2 push me peti `T` par pahunch jaati hai. Agar `T` Harpal wali taraf hota, to peti ke peeche jaane ka rasta nahi hota aur jawab `-1` hota.

**Kyun ye example?** Isse dikhta hai ki Harpal kis taraf hai, ye utna hi zaroori hai jitna peti kahan hai.

### Brute force

Harpal ke cell aur peti ke cell ke har jode ke liye best push ginti rakho, aur padosiyon ko sudhaarte raho jab tak kuch na badle. Ye kaam baar baar dohraata hai aur bade floor par bahut slow hai.

### Optimal

Push ke baad Harpal peti ke purane cell par hota hai, to (peti ka cell, push ki direction) sab kuch tay kar deta hai. In states par BFS chalao, har push ek level. Har state me peti ko deewar maan kar Harpal se floor flood karo. Kisi direction me push tabhi ho sakta hai jab peti ke peeche wala cell flood hua ho aur aage wala cell khaali ho. Peti pehli baar `T` par aaye, wahi jawab hai.

## Code likho

Input padho, `fewestPushes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-godown-crate-fewest-pu-run]]

Time complexity O((R · C)^2) hai aur extra space O(R · C) hai.

Aam galti: sirf peti ke cell ko visited maarna. Baad me doosri taraf se aana hi akela rasta ho sakta hai.

**Jab sirf position se agle moves tay na hon, to jo kami hai use state me daalo.**
