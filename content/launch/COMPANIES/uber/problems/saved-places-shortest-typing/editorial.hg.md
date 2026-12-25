## Samasya

**Har jagah ke liye kam se kam letters batao jinke baad wo zyada se zyada k wali list me aa jaaye.**

```text
Input     Output
4 1       3 4 0 1
park 50
part 40
pan 60
zoo 10
```

`pan` sabse best hai, to use 0 letters chahiye. `park` doosra hai: `p` aur `pa` par bhi `pan` dikhta hai, `par` par `park`. `part` ko poore 4 letters chahiye.

## Samasya samjho

- Bina letter wali list bhi ginti me hai: jawab 0 ho sakta hai.
- Sirf type kiye letters se shuru hone wali jagahein muqable me hoti hain.
- Poora naam bhi lambe popular naamon se haar sakta hai.

> **Note:** Jagah tab dikhti hai jab us prefix wali behtar jagahein k se kam hon.

## Hal tak pahuncho

### Example 1: ek chhota naam lambe popular naam ke neeche

k = 2 aur jagahein "a" (1), "ab" (9), "ac" (8). Khali list me "ab" aur "ac" hain. "a" ke baad bhi wahi do jeette hain, to "a" kabhi nahi dikhta: -1.

**Kyun ye example?** Isse dikhta hai ki lambe naam zyada popular hon to poora naam likhna kaafi nahi.

### Brute force

Har jagah aur har prefix ke liye saari jagahein scan karke us prefix wali behtar jagahein gino. 50000 jagahon par ye arbon checks hain. Jagahon ke har jode ko ek baar dekhna bhi ek arab se zyada steps hai.

### Optimal

Popularity phir naam se sort karo. Isi order me lo, to jo pehle aa chuka wo behtar hai. Har trie node me us se guzarne wali pichhli jagahon ki ginti rakho. Naam par chalo; pehla node, root samet, jiski ginti k se kam ho, jawab deta hai. Phir poore path par ek jodo.

## Code likho

Input padho, `lettersNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saved-places-shortest-typing-run]]

Time complexity O(n log n + total letters) hai aur extra space O(total letters) hai.

Aam galti: test se pehle hi jagah ko counter me jod dena, tab wo apne aap se muqabla karti hai.

**Cheezon ko priority order me lo, to ek counter poori ranking ka kaam karta hai.**
