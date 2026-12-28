## Samasya

**Sirf do shapes dekh kar result ka shape batao, ya axes ka har wo pair jo mel nahi khaata.**

```text
Input           Output
3               fits 5 7
matmul          fits 8 4
2 5 3           clash 1 0
2 3 7
concatenate 0
2 6 4
2 2 4
matmul
2 5 3
2 5 3
```

(5, 3) aur (3, 7) fit hain kyunki 3 se 3 milta hai. (5, 3) shape ki do tables ek jaisi dikhti hain par multiply nahi hoti: 3 ke saamne 5 hai.

## Samasya samjho

- Product mein sirf andar ke do sizes dekhe jaate hain.
- Jodne mein sirf juda hua axis azaad hai.
- Axes ki ginti alag ho to `clash`, bina kisi pair ke.

> **Note:** Asli shape error kam shabdon mein yahi kehta hai. NumPy aksar sirf pehla farq batata hai, isliye ek theek karne ke baad doosra error aa sakta hai.

## Hal tak pahuncho

### Example 1: photos ki do lists

(2, 3, 4) aur (2, 5, 9) ko axis -1 par jodo. 3 axes hain, isliye -1 yaani axis 2, aur wahan 4 aur 9 ka farq maayne nahi rakhta. Axis 0 par 2 aur 2: barabar. Axis 1 par 3 aur 5: clash. Jawab ek hi pair (1, 1) hai.

**Kyun ye example?** Isme negative axis hai, ek barabar jagah hai aur ek clash, isliye har niyam ek baar lagta hai.

### Brute force

Ek ek jagah par chalo aur har farq likh lo. Shape mein zyada se zyada 8 axes hain, isliye seedha tareeka hi tez hai.

### Optimal

Pehle tay karo ki kaunse pairs barabar hone chahiye. `matmul` mein ek hi pair hai. `concatenate` mein remainder se axis ko positive banao, phir baaki saari jagah milao. Kuch alag na ho to pehla shape copy karo aur jude hue axis par dono sizes jodo.

## Code likho

Input padho, `check_shapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: `-1` ko 0 se gini hui jagahon se milana. Koi jagah -1 ke barabar nahi hoti, isliye juda hua axis bhi check ho jaata hai aur sahi jod mana ho jaata hai.

**Shape error ko sawaal ki tarah padho: kaunse do sizes barabar hone chahiye the?**
