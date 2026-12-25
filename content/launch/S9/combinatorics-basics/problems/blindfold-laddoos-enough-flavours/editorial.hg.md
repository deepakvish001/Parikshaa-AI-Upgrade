## Samasya

**Har challenge ke liye batao ki aankh band karke kitne laddoo uthaane par jeet pakki hai.**

```text
Input     Output
4 4       5
5 2 4 1   11
1 2       -1
2 3       6
3 5
2 1
```

Challenge (2, 3) me flavour 1 ke saare 5, aur baaki ke 2, 2 aur 1 laddoo lekar bhi haar sakte ho, yaani 10. 11va laddoo doosra flavour poora karega hi.

## Samasya samjho

- `t` kitne flavours chahiye, aur `r` har ek ke kitne laddoo.
- "Pakki" matlab sabse badkismat haath me bhi.
- `-1` matlab tub me hi `r` laddoo wale `t` flavours nahi hain.

> **Note:** Har challenge me tub phir se bhara hota hai.

## Hal tak pahuncho

### Example 1: teen flavours, do chahiye

Counts 6, 3, 2 aur challenge (2, 3) lo. Do flavours me 3 ya zyada hain, to jeet sakte hain. Sabse bura haath pehle ke saare 6, doosre ke 2 aur teesre ke 2 hai: 10. To 11 uthaane padenge.

**Kyun ye example?** Ek flavour poora khaali hota hai, ek `r` se theek neeche rukta hai, aur ek waise hi `r` se chhota hai.

### Brute force

Har sambhav haath banao aur sabse bada haarne wala rakho. Haathon ki ginti `a[i] + 1` ka product hai, jo bahut hi badi hai.

### Optimal

Jawab sabse bada haarne wala haath plus 1 hai. Haarne wale haath me zyada se zyada `t - 1` flavours `r` ya zyada wale hote hain. Unhe sabse bade counts do aur poora lo. Baaki har flavour zyada se zyada `r - 1` deta hai, ya chhota ho to poora. Bade se chhote sort karo. Binary search se `c` nikaalo, yaani kitne counts `r` ya zyada hain; `c < t` ho to -1. Warna `t - 1` ka prefix sum, phir `(c - t + 1)(r - 1)`, phir `r` se chhote counts ka jod, phir 1.

## Code likho

Input padho, `fewestPicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blindfold-laddoos-enough-flavo-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: jod 32 bit me rakhna, ya chhote flavour ko bhi `r - 1` maan lena jabki usme kam hain.

**Goal pakka karna ho to pehle sabse badi naakami banao.**
