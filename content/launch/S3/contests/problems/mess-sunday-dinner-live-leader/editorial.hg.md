## Samasya

**Har vote message ke baad sabse zyada votes wali dish batao, barabari me jiska count sabse purana ho.**

```text
Input   Output
3 3 6   2
1 2     2
2 3     3
3 3     2
3 2     2
2 0     2
1 0
```

Message 2 ke baad dish 2 aur 3 ek-ek vote par barabar hain, aur dish 2 wahan pehle pahunchi. Message 4 ke baad dish 2 ke do votes aur dish 3 ka ek vote hai.

## Samasya samjho

- Har student ek hi baar ginti hai, to uski current dish yaad rakho.
- Dish ka time wo pal hai jab uske votes aakhri baar badle, upar ya neeche.
- Koi vote na ho to jawab `0` hai.

> **Note:** Ek move do dishes badalta hai. Purani pehle badalti hai, to dono barabar hon to purani ke paas wo number zyada der se hai.

## Hal tak pahuncho

### Example 1: ek leader jo barabari me gir jaata hai

Student 1 aur 2 dish 5 ko vote dete hain aur student 3 dish 8 ko. Dish 5, 2 votes se lead karti hai. Student 1 apna vote wapas leti hai. Dono dishes ka 1 vote hai. Dish 8 ke paas 1 message 3 se hai, dish 5 ke paas message 4 se, to dish 8 lead karti hai.

**Kyun ye example?** Leader haar jaata hai jabki kisi aur dish ko kuch nahi mila, jo "ab tak ka best" variable nahi dekh sakta.

### Brute force

Har message ke baad saari dishes dekho. 60000 dishes aur 60000 messages par ye 3.6 billion steps hain.

### Optimal

Count ke har badlaav ko naya time do. (votes, time, dish) ko ordered set me rakho aur dish badle to uski entry badlo; pehli entry, sabse zyada votes aur phir sabse purana time, hi jawab hai. Heap se bhi hota hai: nayi entries daalo aur top padhne se pehle wo entries hatao jinka time dish ka latest time nahi.

## Code likho

Input padho, `voteLeaders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-sunday-dinner-live-leader-run]]

Time complexity O(q log q) hai aur extra space O(n + d + q) hai.

Aam galti: time sirf tab update karna jab dish ko vote milta hai.

**Jab sabse badi value gir bhi sakti ho, to sirf winner nahi, saari values order me rakho.**
