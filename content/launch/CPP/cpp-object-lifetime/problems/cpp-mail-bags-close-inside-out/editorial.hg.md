## Samasya

**Bags apne totals bahar kaise dein, unke block chahe jaise khatam hon?**

```text
Input    Output
5        + office 0
put 3    + a 1
open a   - a 1 4 1
put 4    - office 3 12 0
close
put 5
```

`office` khud 3 leta hai, bag `a` 4 leta hai aur pehle `1 4` ke saath band hota hai, ek bag khula chhodkar. 5 wale letter ke baad `office` 3 letters aur 12 grams ke saath band hota hai.

## Samasya samjho

- Andar ke bags hamesha bahar wale se pehle destroy hote hain.
- Alarm wahi destructors chalata hai jo `close` chalata hai.

> **Note:** chhodi gayi command kabhi bag nahi banati.

## Hal tak pahuncho

### Example 1: do bags se guzarta alarm

Safe bag `s` mein bag `t` hai jisme 6 ka letter hai. Alarm pehle `t` destroy karta hai, jo 6 `s` ko deta hai; phir `s` destroy hota hai aur 6 `office` ko deta hai.

**Kyun ye example?** koi `close` padhe bina bhi totals sahi hain.

### Brute force

Bags ka stack rakho aur `close`, `alarm` aur ant ke liye haath se pop karo. Teeno raaston ko apna loop chahiye.

### Optimal

Constructor parent se depth leta hai, static member mein khud ko ginta hai aur print karta hai. Destructor ginti ghataata hai, print karta hai, aur totals parent mein jodta hai, jo ab bhi zinda hai kyunki pehle bana tha.

## Code likho

Ek `Bag` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: parent mein `put` par bhi aur band hote waqt bhi jodna, ya ginti ghataane se pehle print karna.

**Destruction andar se bahar hota hai, isliye results destructors mein bahar beh sakte hain.**
