## Samasya

**Har step mein un tokens mein se sabse bade score wala chuno jo text ko diye gaye form ke andar rakhte hain.**

```text
Input       Output
1           4 2 1 0 2 4
3 3 4 4 2
[7]
1 -1 -1
-1 1 2
-1 -1 -1
0 0 1
7 [ 7] [[
1 0
1 0
0 1
1 0
9 1
3 3
5 6
2 2
1 0
```

Model `7` se shuru karta, par form ko pehle `[` chahiye. Uske baad `7` aur `7]` allowed hain, aur ant mein sirf end token.

## Samasya samjho

- Ek token mein kai characters hote hain: sab fit hone chahiye, sirf pehla nahi.
- Token ke baad ki state wahi hai jahan uska walk khatam hua.
- Allowed ka matlab poora hona nahi: text phir bhi atak sakta hai ya steps khatam ho sakte hain.

> **Note:** Asli systems yahi karte hain, sainkdon states aur 100,000 tokens ki vocabulary ke saath, model ke bagal mein CPU par.

## Hal tak pahuncho

### Example 1: ones ki list

State 0 `[` padh kar state 1 par jaati hai; state 1 `1` padh kar wahin rehti hai aur `]` padh kar state 2 par. State 1 mein word `1]` 1, 1, 2 chalta hai aur fit hai; word `]1` 2 tak pahunch kar `1` par toot jaata hai.

**Kyun ye example?** Dono words mein wahi characters hain, sirf walk unhe alag karta hai.

### Brute force

Har step mein har word dobara chalao aur loop se score nikaalo. 4000 words aur 3000 steps par ye 12 million walks hain.

### Optimal

Walk sirf state par depend karta hai, isliye har dekhi hui state ka result rakh lo. Saare words saath chalte hain: ek array unki states rakhta hai, aur har character column ek table lookup hai, dead state ki ek extra row ke saath. Scores ek matrix product hain. Phir ek step bas masked argmax hai.

## Code likho

Input padho, `write_by_the_rules` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * V * d + S * V * word length) hai aur extra space O(T * V + S * V) hai.

Aam galti: Blocked scores ko 0 likhna. Asli scores sab negative ho sakte hain, tab blocked token jeet jaata hai.

**Model batata hai use kya pasand hai, mask batata hai kya allowed hai, aur state yaad rakhti hai hum kahan hain.**
