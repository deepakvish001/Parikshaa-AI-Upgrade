## Samasya

**Har letter ko badhte shift se aage kaise khiskayein, case badle bina?**

```text
Input       Output
2           [Bd-c]
1           [Bpz 12 df]
Ab-z
0
Box 12 ab
```

`k = 1` par `Ab-z` ke teen letters 1, 2 aur 3 jagah chalte hain, to `B`, `d` aur `c` bante hain. Hyphen copy hota hai aur gina nahi jaata.

## Samasya samjho

- Sirf letters khisakte hain aur sirf letters shift badhate hain.
- Shift bahut bada ho sakta hai, isliye use modulo 26 karna zaroori hai.

> **Note:** capitals aur small letters 26 ke do alag ghere hain.

## Hal tak pahuncho

### Example 1: ek chhota label

`k = 2` aur label `y9Y` lo. Pehle letter `y` ki jagah 24 hai. 2 jodne par 26, aur `26 % 26` 0 hai, to wo `a` banta hai. Digit `9` copy hota hai. `Y` doosra letter hai, to 3 chalta hai: 24 aur 3 milke 27, jagah 1, yaani `B`. Jawab `a9B`.

**Kyun ye example?** dono letters ghoom kar aate hain aur beech mein ek digit hai.

### Brute force

Alphabet ko string mein rakho aur ek ek jagah aage badho, aakhri letter ke baad shuru par kood jao. Shift 26 se chhota kar lo to ye sahi hai, par ek letter ke liye 25 tak steps lagte hain.

### Optimal

`ord` character ka number deta hai aur `chr` number ka character. `a` ya `A` ka number ghata kar 0 se 25 ki jagah lo, shift jodo, `% 26` lo, aur base wapas jodo. Characters ko list mein jama karo aur ant mein join karo. Shift sirf letter wali branch mein badhao.

## Code likho

Input padho, `seal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) per label hai aur extra space O(length) hai.

Aam galti: `%` ki jagah ek baar 26 ghatana, jo shift 26 se bada hote hi fail ho jaata hai.

**`ord` se 0..25 mein jao, `%` se ghumao, aur `chr` se wapas aao.**
