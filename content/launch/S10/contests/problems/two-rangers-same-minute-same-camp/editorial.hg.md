## Samasya

**Ek zone ke un camp pairs ko gino jahan se saath chalte do ranger mil sakte hain.**

```text
Input   Output
7 9     2
1 2
2 3
3 4
4 1
4 3
4 5
5 6
6 7
7 5
```

Camps 1 se 4 me har round trip even length ka hai, to wahi camps mil sakte hain jo even steps door hain.

## Samasya samjho

- Zone matlab raaston ka strongly connected component.
- Dono ranger har minute ek ek raasta chalte hain, to unka time barabar hai.
- Usi camp par lautne wala raasta length 1 ka round trip hai.

> **Note:** Alag zones ke pair kabhi count nahi hote.

## Hal tak pahuncho

### Example 1: shortcut wala square

Loop 1, 2, 3, 4 lo aur 3 se wapas 1 ka ek raasta. Round trips ki lengths 4 aur 3 hain, jinka common divisor 1 hai. To ranger jitne chahe minute kharch kar sakta hai, aur saare 6 pairs mil sakte hain.

**Kyun ye example?** Isse dikhta hai ki ek extra raasta jawab ko 2 pairs se 6 kar deta hai.

### Brute force

Har shuruaati pair se position pairs ko search karo. 40000 camps par 800 million pairs hain, itne search nahi ho sakte.

### Optimal

Zones nikalo. Har zone me kisi bhi camp se BFS chalao aur uske raaston par level[a] + 1 - level[b] ka gcd g lo. Yahi saari round trip lengths ka gcd hai. Modulo g same level wale camps kaafi minutes baad mil sakte hain; alag level wale hamesha alag class me rehte hain. Har class ke andar pairs gino.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-rangers-same-minute-same-c-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Ye maan lena ki ek zone ke do camps hamesha mil sakte hain. Ek akela loop iska ulta example hai.

**Strongly connected graph me time uski cycles ke gcd ke modulo me maayne rakhta hai.**
