## Samasya

**Har position aur doori ke liye us position se shuru sabse lamba tukda batao jo `d` ya usse door bhi shuru hota ho.**

```text
Input    Output
abcabc   3
3        0
1 3      2
2 4
5 3
```

`abcabc` me sawaal (1, 3) ko position 4 milti hai jo `abc` dohrati hai. Sawaal (2, 4) sirf position 6 le sakta hai, jo doosre letter se shuru hoti hai, to jawab 0 hai.

## Samasya samjho

- Copy `i` se pehle ya baad kahin bhi shuru ho sakti hai, aur pehle tukde ke upar chadh sakti hai.
- Badi lambai mushkil hai: agar `L` chalti hai to har chhoti lambai bhi chalti hai.
- Doori har sawaal me badalti hai.

> **Note:** Jo positions `i` ke saath pehle `L` letters share karti hain, wo suffixes ke sorted order me ek block banati hain.

## Hal tak pahuncho

### Example 1: ek paas wali copy aur ek door wali

`aabaab` lo aur position 4, `d = 2`. Position 1 teen door hai aur `aab` dohrati hai, to jawab 3 hai. `d = 4` par baayen ya daayen koi position kaafi door nahi, to jawab 0 hai.

**Kyun ye example?** Isse dikhta hai ki sirf letters nahi, doori bhi jawab tay karti hai.

### Brute force

Har door position try karo aur letters milao. Bahut sawaal hon to ye billions of steps leta hai.

### Optimal

Suffix array aur padosiyon ki common prefix lambai banao. Sabse badi common lambai se neeche ki taraf padosiyon ko jodo; har jod ek tree node hai jiski depth wahi lambai hai. Node me theek wahi starts hain jinke shuru ke letters ek jaise hain, to sirf sabse chhota aur bada start chahiye. Sahi node ke upar har node sahi hai, isliye binary lifting pehla node dhoondh leti hai.

## Code likho

Input padho, `farEchoes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phrase-heard-again-far-away-run]]

Time complexity O((n log n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf sorted order ke padosi dekhna. Wo sabse milte-julte suffix hain par bahut paas shuru ho sakte hain.

**Doori ki shart prefixes ke tree me sabse chhote aur bade start ki jaanch ban jaati hai.**
