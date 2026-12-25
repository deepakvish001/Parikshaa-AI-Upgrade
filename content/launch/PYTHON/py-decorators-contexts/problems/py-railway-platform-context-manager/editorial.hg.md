## Samasya

**Ek block ke liye platform kaise rokein aur hamesha wapas karein?**

```text
Input            Output
2 2              in 1 A1, busy 1, in 2 B2, busy 2, out 2 B2, out 1 A1, done | - -
- -              in 1 C3, busy 1, out 1 C3, failed | - -
2 1 A1 2 B2 ok
1 1 C3 fail
```

Pehli request platform `1` mein, phir `2` mein ghusti hai, aur ulte order mein nikalti hai. Doosri mein block ke andar kaam raise karta hai; pehle platform khaali hota hai aur tabhi program `failed` likhta hai.

## Samasya samjho

- Mana hui train kuch nahi badalti, par pehle se khule blocks band hote hain.
- `as` ke baad wali value har bhare platform ko ginti hai, subah wali trains ko bhi.

> **Note:** exception aage jaani chahiye, isliye use catch mat karo.

## Hal tak pahuncho

### Example 1: ek train aur fail hota kaam

Teen khaali platforms aur `occupy(board, 3, "Z9", log)` lo. Block mein ghusne par generator `yield` tak chalta hai: platform khaali hai, to `Z9` rakhi jaati hai, `in 3 Z9` log hota hai aur block ko `1` milta hai. Block raise karta hai. Error `yield` wali line par aati hai, `finally` platform `3` khaali karke `out 3 Z9` log karta hai, aur error program tak jaati hai.

**Kyun ye example?** platform chhoota jabki kaam ke baad wali line tak koi pahuncha hi nahi.

### Brute force

Yaad rakho request ne kaunse platforms liye, aur normal ant ke baad aur har `except` mein unhe haath se khaali karo. Ek raasta bhoole to platform hamesha ke liye atka.

### Optimal

`@contextmanager` generator ko uske ek `yield` par baant deta hai: pehle wala hissa entry par chalta hai, baad wala exit par. Block raise kare to Python wahi exception generator ke andar `yield` par phenkta hai. Isliye `yield` ko `try` mein rakho aur chhodne ka kaam `finally` mein. Bhare platform ki jaanch `try` se pehle karo, kyunki abhi kuch liya hi nahi gaya.

## Code likho

Input padho, `occupy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n * k) hai aur extra space O(n + k) hai.

Aam galti: cleanup seedha `yield` ke baad likhna, ya `try` itna pehle shuru karna ki mana karne par doosri train ka platform khaali ho jaaye.

**Lo, phir `try: yield`, phir `finally` mein wapas do.**
