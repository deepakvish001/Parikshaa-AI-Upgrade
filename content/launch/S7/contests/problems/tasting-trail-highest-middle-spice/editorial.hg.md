## Samasya

**Counter 1 se n tak saare trails me spice levels ka sabse bada lower beech wala value batao.**

```text
Input     Output
4 4       7
5 1 9 7
1 2
1 3
2 4
3 4
```

Do trails hain. Unke sorted spices 1 5 7 aur 5 7 9 hain, to beech wale 5 aur 7.

## Samasya samjho

- Lanes sirf chhote number se bade number ki taraf jaati hain, to number order me kaam karna safe hai.
- Even ginti wale trail me beech wala do central values me se chhota hai.
- `-1` matlab counter n tak pahunch nahi sakte.

> **Note:** Jawab hamesha kisi spice level ke barabar hota hai.

## Hal tak pahuncho

### Example 1: ek akela sawaal

Ek trail ke spices 2, 8, 3, 9 hain aur hum level 8 puchte hain. Marks -1, +1, -1, +1 hain, total 0, to beech wala 8 se chhota hai. Sach me sorted list 2 3 8 9 ka beech wala 3 hai. Ab level 3 pucho: marks -1, +1, +1, +1, total 2, to beech wala kam se kam 3 hai.

**Kyun ye example?** Isse dikhta hai ki lower beech wale ke liye zero total kaafi nahi.

### Brute force

Har trail banao aur uske spices sort karo. Trails exponential badhte hain, to sirf chhote graphs chalte hain.

### Optimal

Haan ya na wala sawaal pucho: kya koi trail hai jiska beech wala x ya zyada ho? Har counter ko `s >= x` par +1, warna -1 do. Beech wala x ya zyada tabhi hai jab marks ka total positive ho. Har counter tak sabse bada total uske pehle wale padosiyon ka best plus uska mark hai, yaani saari lanes par ek pass. Level x chalta hai to usse neeche ke saare chalte hain, isliye sorted levels par binary search karo.

## Code likho

Input padho, `bestMiddle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tasting-trail-highest-middle-s-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: har counter par ek best beech wala value rakhna. Do trails ko sirf beech wale se compare nahi kar sakte, kyunki aage ke counters jeetne wale ko badal dete hain.

**Level tay karte hi median ka sawaal jod ka sawaal ban jaata hai.**
