## Samasya

**Har stall ke do bounds ke saath depot rounds chalao aur gino ki phir bhi kitni distances naapni padi.**

```text
Input     Output
1         8
4 2 1 1   1.000000
0         11.500000
2
10
13
0
9
```

Shuruaat ke baad koi upar wala number apne bar se aage nahi jaata, isliye ginti 8 hi rehti hai aur depots 1 aur 11.5 par jaate hain.

## Samasya samjho

- Upar aur neeche wale numbers dheele ho sakte hain, par galat kabhi nahi.
- Pehla test muft hai; doosre mein ek distance lagti hai.
- `rounds` rounds hamesha chalte hain, chahe kuch na hile.

> **Note:** Gap ka aadha kyun? Agar stall apne depot se agle depot ke aadhe raaste ke andar hai, to doosra depot kam se kam utna hi door hai.

## Hal tak pahuncho

### Example 1: chaar stalls aur ek chhalaang

Stalls 0, 3, 9, 30 aur depots 0, 8. Doosra depot 19.5 par chala jaata hai. Stall 9 ka upar wala number 1 + 11.5 = 12.5 hai aur bar 9. Uski asli distance 10.5 ab bhi 9 se zyada hai, isliye wo doosra depot dekhta hai, 7.5 paata hai aur badal jaata hai. Stall 30 ko ek hi distance chahiye.

**Kyun ye example?** Ek hi round mein rule ke teeno ant dikh jaate hain.

### Brute force

Bina bounds ke har round saari n · k distances naapta hai: 40,000 stalls, 20 depots aur 15 rounds par 12 million.

### Optimal

Depot, upar aur neeche wala number teen arrays mein rakho. Move ke baad array steps se jodo aur ghatao, aur bar ek baar nikaalo. Bar se upar wale stalls chuno, unka apna depot naapo, phir se chuno, aur sirf inke liye shuruaat wala scan chalao.

## Code likho

Input padho, `fewer_looks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k · d) for the start, then O(n + k^2 d) and the measured distances for each round hai aur extra space O(n · k) hai.

Aam galti: Doosre number ko apne depot ke move se ghatana. Khatra baaki depots se hai, isliye sabse bada move gina jaata hai.

**Hamesha sach rehne wala sasta bound us exact number se behtar hai jo kisi ko chahiye hi nahi.**
