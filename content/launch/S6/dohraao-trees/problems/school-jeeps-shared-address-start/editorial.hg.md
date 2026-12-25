## Samasya

**Mehmaanon ko theek k wali jeeps me aise bithao ki common shuruaat ka total sabse bada ho.**

```text
Input   Output
3 2     2
abc
abd
ax
```

Shuruaat `a` par 3 mehmaan hain, 1 jeep ban sakti hai, aur `ab` par 2 mehmaan hain, 1 jeep. Total 2 hai.

## Samasya samjho

- Jeep me theek `k` mehmaan chahiye.
- Score `L` ka matlab jeep length 1 se `L` tak ki shuruaatein share karti hai.
- Bache hue mehmaanon ka koi nuksaan nahi.

> **Note:** Score ko tod sakte hain: jeep ki har common shuruaat ke liye ek point.

## Hal tak pahuncho

### Example 1: do paas wali jodiyan

`abx`, `aby`, `acz`, `ac` lo, k = 2. Shuruaat `a` par 4 mehmaan hain, to 2 points. `ab` aur `ac` par 2 mehmaan hain, to 1-1 point. Gehri shuruaaton par 1 mehmaan hai. Total 4 hai.

**Kyun ye example?** Dono jeeps apni do letter wali shuruaat ke andar bhar jaati hain, ek doosre se kuch chheene bina.

### Brute force

Jeeps aur pichhe chhode mehmaanon ka har chunav try karo. Chunav bahut tez badhte hain, to ye sirf lagbhag das mehmaanon tak chalta hai.

### Optimal

Jeep ko har us trie node ka ek point milta hai jisse uske saare mehmaan guzarte hain. `c` mehmaanon wala node zyada se zyada `c / k` jeeps ko de sakta hai. Sabse gehre nodes se upar jeeps bharne par har node par ye limit milti hai, to jawab har node par `c / k` (neeche round) ka sum hai.

## Code likho

Input padho, `bestShare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:school-jeeps-shared-address-st-run]]

Time complexity O(total length) hai aur extra space O(26 · total length) hai.

Aam galti: codes sort karke fixed blocks me kaatna, jo achhe groups tod deta hai.

**Har jeep ka nahi, har trie node ka yogdaan gino.**
