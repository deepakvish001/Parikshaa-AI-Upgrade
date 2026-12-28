## Samasya

**Kam sawaalon mein wo aakhri stage dhoondho jo pakka same hai aur wo pehli jo pakka alag hai.**

```text
Input   Output
2       2 3
8 3     1 4
1 4
5 2
2 2 3
```

Stage 4 beech mein hai aur compare nahi ho sakti. Galti 3 par hai, yaani usse pehle, isliye 4 se pehle ka kuch bhi phenka nahi ja sakta.

## Samasya samjho

- `"same"` us stage aur usse pehle ki sab stages ko saaf karta hai; `"different"` galti ko us stage par ya pehle rakhta hai.
- `"skip"` kisi ko saaf nahi karta.
- Jawab ek pair hai, kyunki galti aise block ke andar ho sakti hai jise koi compare nahi kar sakta.

> **Note:** Asli bisect tools mein bhi isi wajah se skip jawab hota hai: kuch purane versions build hi nahi hote.

## Hal tak pahuncho

### Example 1: das stages, 5 aur 6 band

Maano galti 4 par hai. Stage 5 skip hui, phir 6 bhi. Baaki saat ke beech mein 4 hai: different. Bachi 1 se 3: 2 kehti hai same, 3 kehti hai same. Paanch sawaalon ke baad jawab 3 aur 4 hai.

**Kyun ye example?** Pehle do sawaal galti ke theek bagal ki band stages par pade, aur koi sira nahi khiska.

### Brute force

Shuru se har stage poochho. Ye sahi hai, par ek million stages par ek million tak sawaal lagte hain.

### Optimal

Do sire aur unke beech ki skip hui stages rakho. Jo stages ab tak nahi poochhi, unmein beech wali poochho. Jawab unmein se zyada se zyada aadhi chhodta hai, ye zyada se zyada $\lceil \log_2 n \rceil$ baar hota hai; skip ek hataata hai, zyada se zyada $s$ baar. Isliye limit hamesha bachti hai, do sawaal upar se. Jab bina poochhi koi na bache to ruko.

## Code likho

Input padho, `blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n + s) questions, O((log n + s) s) steps hai aur extra space O(s) hai.

Aam galti: Band stage ko yaad rakhe bina aage badh jaana. Tab chaude block ki keemat har jawab ke baad phir deni padti hai.

**"Pata nahi" apne aap mein ek jawab hai; use haan ya na mein mat daalo.**
