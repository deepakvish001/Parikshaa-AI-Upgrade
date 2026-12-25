## Samasya

**Har tarah ki sheet ke liye `try` statement ke chaar block kis order mein chalte hain?**

```text
Input   Output
3       pass: try else finally
72      absent: try finally
0       redo: try except finally
ab
```

72 mein kuch fail nahi hota, isliye `try`, `else`, `finally` log hote hain. 0 mein `return` `try` se nikal jaata hai, isliye sirf `try` aur `finally` aate hain. `ab` ka log `try`, `except`, `finally` hai.

## Samasya samjho

- `finally` chalta hai chahe statement kaise bhi chhoota ho: ant se, `return` se ya error se.
- `else` ki error pehle `finally` se guzarti hai, phir caller tak jaati hai, jo `caught` log karta hai.

> **Note:** `except` block sirf `try` block ko bachata hai, `else` ko nahi.

## Hal tak pahuncho

### Example 1: bahut bada mark

Text `120` lo. Word `try` log hota hai aur `int` 120 deta hai, jo na negative hai na 0. Koi error nahi, to `else` chalta hai aur `else` log karta hai. Wo `ValueError` raise karta hai. Error bahar jaane se pehle `finally` `finally` log karta hai. Caller use pakad kar `caught` likhta hai.

**Kyun ye example?** ye dikhata hai ki ek hi tarah ki error, raise karne wale block ke hisaab se alag treat hoti hai.

### Brute force

Har text ko `if` se paanch cases mein baanto aur har case ka poora log likho. Lines sahi aati hain, par words baar baar likhne padte hain aur ye nahi dikhta ki Python blocks kaise chalata hai.

### Optimal

Ek `try` statement poora order muft mein deta hai. Risky conversion `try` mein, handler `except ValueError` mein, sahi mark wala kaam `else` mein, aur aakhri word `finally` mein rakho. Phir Python har raaste par `finally` chalata hai, jaldi return aur error par bhi.

## Code likho

Input padho, `grade` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: 100 se upar wala check `try` ke andar rakhna, jisse apna hi `except` use `redo` bana deta hai.

**`except` sirf `try` ko bachata hai, aur `finally` hamesha chalta hai.**
