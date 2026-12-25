## Samasya

**Tay karo ki valid order koi nahi, ek, ya kai hain, aur order ya pehli choice batao.**

```text
Input   Output
4 4     UNIQUE
2 4     2 4 1 3
4 1
1 3
2 1
```

Sirf note 2 se pehle kuch nahi. Uske baad sirf note 4 free hai, phir sirf note 1, phir sirf note 3. To theek ek order hai.

## Samasya samjho

- Rule `u v` `u` ko `v` se pehle rakhta hai.
- Choice matlab ek hi waqt par do notes free hon.
- Circle matlab kuch notes kabhi padhe hi nahi ja sakte.

> **Note:** Circle choice se bhaari hai: circle ho to koi valid order hai hi nahi.

## Hal tak pahuncho

### Example 1: der wali choice aur chhupa circle

3 notes par rules `1 2`, `1 3` lo. Step 1 par note 1 majboori hai. Phir note 2 aur 3 dono free hain, to jawab `MANY 2`. Rules `2 3` aur `3 2` jodo to jawab `IMPOSSIBLE` ho jaata hai.

**Kyun ye example?** Wahi rules choice dete hain, aur do aur rules se koi order hi nahi bachta. Isliye final jawab me circle check pehle aana chahiye.

### Brute force

Har step par free notes ki list banane ke liye saare rules dekho. 100000 notes par ye arabon checks hain.

### Optimal

Har note ke liye pehle wale unread notes gino aur free notes ki list rakho. Note uthane se pehle, list me do ya zyada hon aur abhi tak choice record na ho, to step number likh lo. Koi bhi note lo aur doosron ko free karo. Aakhir me `n` se kam notes padhe to circle. Warna step record hua to kai orders, nahi to akela.

## Code likho

Input padho, `readingOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-to-read-the-clues-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: pehli choice par ruk jaana aur circle check na karna.

**Unique order matlab ready list me hamesha theek ek node.**
