## Samasya

**Score ke hisaab se greedy likho, par sirf un tokens se jinke baad brackets sahi hon aur time par band ho saken.**

```text
Input         Output
1             0 4 2 1
4 5           3 3 1 1
-
( ) ] } [x
9 8 7 6 5 0
5 3 9 9 8 0
9 8 1 7 9 9
5 1 9 9 9 7
```

`([x` ke baad do brackets khule hain aur do steps bache hain, isliye dono steps ko ek ek band karna hi hai, score kuch bhi ho. Isiliye aakhri do ginti 1 hain.

## Samasya samjho

- Token ke characters order mein gine jaate hain: `)(` ko pehle ek khula round bracket chahiye.
- Budget token ke baad dekha jaata hai, us waqt bache steps ke saath.
- End token ko khaali stack chahiye; wo `vocab` ka hissa nahi hai.

> **Note:** Rule ek step par sahi hai to agle par bhi nibh sakta hai: top bracket ka akela closer height ek ghatata hai, theek jaise steps ghatte hain. Isliye likhne wala kabhi nahi atakta.

## Hal tak pahuncho

### Example 1: chhota sa text

Teen steps, kuch khula nahi. `([` 2 khule chhodta hai aur uske baad 2 steps hain: allowed. Ab sirf `]` fit hai, baaki takraate hain ya height zyada rakhte hain. Phir sirf `)`. Text `([])` hai.

**Kyun ye example?** Height turant girti line ko chhoo leti hai, aur wahan se har step majboori hai.

### Brute force

Har token ko text mein jodo aur poora text dobara check karo. 5,000 steps aur lambe text par characters bahut zyada ho jaate hain.

### Optimal

Sirf khule brackets ka matlab hai, isliye unhe stack mein rakho. Token ke andar ke pairs kat jaate hain; bachte hain kuch closers aur phir kuch openers, ya takraav. Ye ek baar taiyaar kar lo. Har step par closers ko stack ke top se aur nayi height ko bache steps se milao, phir pass hue tokens mein sabse achha score lo.

## Code likho

Input padho, `write_closed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * V) hai aur extra space O(T + V) hai.

Aam galti: Khule brackets ko kism ke bina ginna. Height sahi hoti hai, par `(]` nikal jaata hai.

**Grammar stack mein rehti hai, aur deadline ek chhat hai jo har step ek neeche aati hai.**
