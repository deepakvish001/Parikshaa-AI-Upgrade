## Samasya

**`n` minutes ki up down walk banao jo ground par khatam ho aur mehnat theek `s` ho.**

```text
Input   Output
2       UUDDUD
6 5     NO
4 6
```

6 minute aur mehnat 5 ke liye walk UUDDUD chalti hai. 4 minute me UUDD bhi sirf 4 tak pahunchti hai.

## Samasya samjho

- `n` even hona chahiye, har up ko ek down chahiye.
- Mehnat walk ke neeche ka area hai.
- Koi bhi sahi walk maani jaati hai.

> **Note:** `n = 2m` minutes me values `m · m` tak jaati hain, jo 32 bits me nahi aati.

## Hal tak pahuncho

### Example 1: chhe minute

`m = 3`. Sabse flat walk UDUDUD ki mehnat 3 hai aur sabse oonchi UUUDDD ki 9. DU ko UD karna ek minute ko 2 upar uthata hai, to sirf 3, 5, 7 aur 9 ban sakte hain. 7 ke liye 2 lifts chahiye: doosra U 1 jagah aur teesra U 1 jagah khiskta hai, UUDUDD milta hai.

**Kyun ye example?** Ek length ki saari possible mehnat gin sakte hain.

### Brute force

Minute, step aur mehnat par search. Sirf darjan bhar minute tak sahi chalta hai.

### Optimal

`m = n / 2` lo. Sabse kam mehnat `m` aur sabse zyada `m · m` hai, aur har DU ko UD karna theek 2 jodta hai. To `m ≤ s ≤ m · m` aur `s - m` even chahiye. Shuru me k-va U minute `2k + 1` me hai. Use `d` minute pehle lane se `2d` judta hai. 0 se ginti me k-va U zyada se zyada `k` jagah khisak sakta hai, aur har ek baari baari `min(k, extra)` le to order legal rehta hai. Saari lifts milkar theek sabse badi mehnat banti hai, to greedy hamesha poora hota hai.

## Code likho

Input padho, `stairWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:physio-stair-walk-exact-total-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: parity check bhoolna, ya `m · m` 32-bit type me multiply karna.

**Construction me pehle sabse chhota, sabse bada aur har chhote badlaav ka jod dhoondho.**
