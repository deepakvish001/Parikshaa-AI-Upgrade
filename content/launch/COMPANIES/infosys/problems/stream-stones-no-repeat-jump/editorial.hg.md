## Samasya

**Sabse sasta crossing batao jab lagataar do jumps ki lambai ek jaisi nahi ho sakti.**

```text
Input       Output
5           5
4 2 9 1 3
```

Door wala kinara position 6 hai. Raasta 0, 2, 5, 6 me jumps 2, 3 aur 1 hain, har jump pichhle se alag, aur kharch 2 + 3 = 5 hai.

## Samasya samjho

- Position `n + 1` door wala kinara hai aur uska kharch nahi.
- `-1` wale patthar ka use bilkul nahi ho sakta.
- Jawab 32 bit se bada ho sakta hai.

> **Note:** Agla jump pichhle jump par depend karta hai, to sirf patthar batana kaafi nahi.

## Hal tak pahuncho

### Example 1: ek chhota naala jisme ek patthar dooba hai

Patthar 5, -1, 4 lo. 1 ka jump 5 second me patthar 1 par le jata hai. Wahan se 3 ka jump kinare 4 par pahunchata hai. 3 ka jump seedha patthar 3 par 4 second leta hai aur phir 1 ka jump kinare tak. To jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki jab patthar gayab ho to jumps ki lambai ka kram maayne rakhta hai.

### Brute force

Har jump sequence try karo. Har extra patthar par sequences karib 1.4 guna ho jaati hain, to 100000 patthar ke liye ye nahi chalega.

### Optimal

`best[p][j]` rakho: `j` lambai ke jump ke baad `p` par khade hone ka sabse sasta time. Ye position `p - j` se aata hai jiska pichhla jump `j` na ho, plus patthar `p` ka time. Shuruaat me koi pichhla jump nahi, to har pehla jump allowed hai. Har position par gine-chune options hain, to ek pass kaafi hai.

## Code likho

Input padho, `cheapestCrossing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stream-stones-no-repeat-jump-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har patthar ka sirf sabse sasta time rakhna. Thoda mehenga raasta, jiska aakhri jump alag ho, wahi aage jaane wala akela raasta ho sakta hai.

**Jab agla faisla pichhle par depend kare, to pichhla faisla state me daalo.**
