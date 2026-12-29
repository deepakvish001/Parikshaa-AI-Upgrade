## Samasya

**Dishes ko dishes ke upar lapetne do, har ek apna price aur words jode.**

```text
Input               Output
7                   70
dosa a plain 40     plain+cheese+onion
top b a cheese 20   40
top c b onion 10    plain+cheese
price c
label c
price a
label b
```

`c` se poochha sawaal andar jaata hai: onion cheese se poochhti hai, cheese dosa se. Jawab 40, 60 aur 70 bankar wapas aate hain.

## Samasya samjho

- `Topping` ke andar dish hai aur wo khud bhi dish hai. Isliye wo kisi ke bhi upar aati hai, aur uske upar bhi kuch bhi aata hai.
- `Family` andar wali dish ke jawab ko double karti hai. Jo uske bahar hai wo double nahi hota.
- Andar wali dish mein kuch nahi likha jaata, isliye wo akeli bhi bik sakti hai aur do orders mein bhi ho sakti hai.

> **Note:** Yahi decorator pattern hai: bahar se wahi interface, andar ek kaam zyada.

## Hal tak pahuncho

### Example 1: family size ka masala dosa

30 ka dosa, uske upar 15 ka masala, uske upar family size, sabse upar 5 ki chutney. Price poochhne par chutney family size ka intezaar karti hai, aur wo masala ka: 45, phir 90, phir 95.

**Kyun ye example?** Ek topping double hone ke andar hai aur ek bahar, isliye number mein kram dikhta hai.

### Brute force

Ek hi class ko toppings ki list aur family size ka flag do. Flag ye nahi batata ki kaunsi topping pehle aayi, aur har nayi baat ke liye wahi class phir kholni padti hai.

### Optimal

Ek interface ki teen chhoti classes. Wrapper andar wali dish rakhta hai, sawaal aage bhejta hai aur jawab ko thoda badalta hai. Wo kabhi nahi poochhta ki andar kaunsi class hai, isliye program ki `Special` turant chalti hai.

```text
              «interface»
                 Dish <-----------------+
           price(), label()             |
      ^        ^         ^        ^     | inside (1)
      |        |         |        |     |
    Dosa    Special    Topping  Family  |
         (the program's)  |        |    |
                          +--------+----+
```

## Code likho

Ek `Topping` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a question, k wrappers hai aur extra space O(1) for a wrapper hai.

Aam galti: Constructor mein hi `inside.price()` le lena. Board badalne tak sab theek dikhta hai; uske baad wrapper kal ka price batata rehta hai.

**Wrapper object ko rakhta hai, uske jawab ko nahi.**
