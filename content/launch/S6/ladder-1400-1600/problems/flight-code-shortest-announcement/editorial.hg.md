## Samasya

**Har code ke liye wo sabse chhota shuru jodo jo kisi aur code ka nahi hai.**

```text
Input   Output
4       9
del
aix
dxb
ai
```

ai ko dono letters chahiye aur phir bhi wo aix ka shuru hai, to 2 letters. aix ko 3 chahiye. del aur dxb doosre letter par alag hote hain, to dono ke 2 letters. Total 9.

## Samasya samjho

- Shuru ka matlab hai code ke pehle kuch letters.
- Jab poora code kisi aur code ka shuru ho, to uska jawab uski poori length hai.
- Har flight ke liye ek number judta hai, har alag shuru ke liye nahi.

> **Note:** Codes alag hain, to lamba code chhote code ko apne shuru me rakh sakta hai, par uske barabar nahi ho sakta.

## Hal tak pahuncho

### Example 1: teen codes jinka shuru milta hai

car, cart aur cup lo. Sort karne par car aur cart ke 3 letters common hain, aur cart aur cup ka 1. car sirf 3 letters le sakta hai. cart ko 4 chahiye. cup ko 2. Total 9.

**Kyun ye example?** Ek code poora doosre ke andar hai, isliye length wali seema zaroori hai.

### Brute force

Har code ke liye har length try karo aur baaki sabhi codes se milao. 50000 codes me ye arbon checks hain.

### Optimal

Sorting ke baad common shuru wale codes saath baithte hain. Isliye `codes[i]` se sabse lamba shuru baantne wala code theek pehle ya theek baad me hota hai. Har adjacent jodi ki common length ek baar nikalo. Phir flight ko `max(left, right) + 1` letters chahiye, apni length se zyada nahi. Har node par codes ginne wala trie bhi yahi jawab deta hai.

## Code likho

Input padho, `lettersSpoken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flight-code-shortest-announcem-run]]

Time complexity O(S · log n), S is the total number of letters hai aur extra space O(S) hai.

Aam galti: sirf agla code dekhna, ya jawab ko code ki length par rokna bhool jaana.

**Sorted padosi hi sabse lamba shuru baant-te hain.**
