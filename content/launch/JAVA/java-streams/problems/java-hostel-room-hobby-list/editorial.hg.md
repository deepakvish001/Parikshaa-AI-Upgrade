## Samasya

**Floor ki alag alag hobbies kaunsi hain, jis order mein wo pehli baar aati hain?**

```text
Input              Output
3                  4
2 music chess      music chess yoga art
0
3 yoga music art
```

Room by room padhne par music, chess, phir khali room, phir yoga, music aur art aate hain. Doosra music hat jaata hai, chaar hobbies bachti hain.

## Samasya samjho

- Input list ke andar list hai.
- Repeat hui hobby apni pehli jagah rakhti hai.

> **Note:** `c = 0` waale rooms kuch nahi jodte.

## Hal tak pahuncho

### Example 1: do rooms, ek common hobby

Rooms `[kho, art]` aur `[art, run]` lo. `flatMap` se kho, art, art, run aata hai. `distinct` kho aur art ko jaane deta hai, doosra art rokta hai, aur run ko jaane deta hai. Answer kho art run hai.

**Kyun ye example?** repeat doosre room mein hai, jahan har room ka alag check use miss kar deta.

### Brute force

Rooms par loop, har room par loop, aur daalne se pehle `if (!answer.contains(w))`. Ye sahi hai, par `contains` har baar answer par chalta hai, to hazaaron alag words par laakhon comparisons lagte hain.

### Optimal

`rooms.stream()` lists ki stream hai. `flatMap(List::stream)` har list ko chhoti stream banata hai aur sabko ek ke peeche ek jod deta hai, to bahar words ki stream aati hai. `map` se streams ki stream milti. `distinct()` dekhe hue ko yaad rakhta hai aur sirf pehli copy jaane deta hai, order waisa hi rehta hai. `collect` unhe list mein daalta hai, aur uska size ginti hai.

## Code likho

Input padho, `floorHobbies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) hai aur extra space O(d) hai.

Aam galti: `distinct` sirf har room ke andar lagana, to do rooms ki common hobby do baar dikhti hai, ya pehli baar wale order ki jagah sort kar dena.

**`map` ek item ka ek result deta hai; `flatMap` kitne bhi deta hai aur unhe saath saath bicha deta hai.**
