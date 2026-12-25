## Samasya

**Plates ke dher ko array mein kaise rakhein ki full aur khaali rack par bhi sahi jawab mile?**

```text
Input   Output
3 4     ok
1 7     ok
1 9     9
3       9
2       7
        1
```

Pehle plate 7 jaati hai aur uske upar 9. Peek 9 padhta hai aur rehne deta hai, pop 9 padhta hai aur hataata hai, isliye copy mein sirf 7 bachta hai aur rack ka size 1 hai.

## Samasya samjho

- Jo plate sabse baad mein push hui wahi sabse pehle pop hoti hai.
- Mana hua push ya pop kuch bhi nahi badalta.

> **Note:** plate number 0 ya -1 ho sakta hai, isliye number khud "empty" nahi bata sakta; ye kaam return value karti hai.

## Hal tak pahuncho

### Example 1: do ki jagah wala rack bharna

cap 2 ka rack lo. Push 3: wo item[0] mein jaata hai aur size 1 ho jaata hai. Push 4: item[1], size 2. Push 5: size cap ke barabar hai, to jawab full hai aur kuch nahi likha jaata. Pop: size 1 ho jaata hai aur item[1], yaani 4, wapas milta hai.

**Kyun ye example?** mana hui plate 5 kahin nahi dikhti, aur pop ke baad top 3 hai.

### Brute force

Top ko item[0] par rakho aur har push aur pop par har plate ko ek jagah khiskao. Chalta hai, par har operation ka kharcha plates ki ginti jitna hai.

### Optimal

Neeche wali plate ko item[0] par rakho. Tab size hi ginti hai aur wahi agli khaali jagah ka index bhi. Push item[size] mein likhkar ek badhata hai; pop ek ghata kar item[size] padhta hai; peek item[size - 1] padhta hai aur kuch nahi badalta. Struct copy karne se array bhi copy hota hai, isliye copy ko bina dar khaali kar sakte ho.

## Code likho

Input padho, `rack_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per operation hai aur extra space O(cap) hai.

Aam galti: full check mein `size > cap` likhna, jisse ek extra plate andar aa jaati hai.

**Likhne se pehle full check karo aur padhne se pehle khaali check.**
