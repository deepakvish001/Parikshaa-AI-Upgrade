## Samasya

**Har k ke liye gino ki k minute baad kitne transformers me surge hai.**

```text
Input                 Output
7 3                   7
2 3 4 3 3 6 1         4
0                     3
2
1000000000000000000
```

Loops ke bahar khatam hone wali sabse lambi chains ki lambai 0 (7 aur 5 par), 1 (1 par) aur 2 (2 par) hai. Loops me 3 transformer hain. To k = 0 par 7, k = 2 par 3 + 1 = 4, aur bahut bade k par 3.

## Samasya samjho

- `to[i]` wo akeli jagah hai jahan `i` ka surge ja sakta hai.
- Milne wale do surge saath rehte hain, isliye hum jagah ginte hain, surge nahi.
- `k` 0 bhi ho sakta hai, tab saare `n` transformers me surge hota hai.

> **Note:** Zyada se zyada n minute baad jagahon ka set badalna band ho jaata hai, to n se bada har k, n jaisa hai.

## Hal tak pahuncho

### Example 1: ek chain aur ek chhoti side branch

to = 1, 1, 2, 3, 1 lo. Transformer 1 khud par loop karta hai. 4, 3, 2 aur 5 par khatam chains ki lambai 0, 1, 2 aur 0 hai. k = 1 par jawab 1 aur kam se kam 1 lambai wali do chains, yani 3. k = 2 par 2.

**Kyun ye example?** Chhoti chain wali side branch pehle gayab hoti hai, isse dikhta hai ki har transformer ka apna expiry time hai.

### Brute force

Surges ke poore set ko ek-ek minute chalao. Har sawaal me n size ke n tak steps lagte hain, 25000 sawaalon ke liye bahut slow.

### Optimal

Minute k par transformer v me surge tabhi hota hai jab k lines ka koi raasta v par khatam ho. Loop wala transformer jitna chaaho ghoom sakta hai, to wo hamesha ginta hai. Baaki kisi ka khud tak waapsi raasta nahi, to uski sabse lambi incoming chain seemit hai. Jin me koi bachi incoming line nahi, unhe ek-ek karke hatao, aur parent ko ab tak ki sabse lambi chain plus ek do. Loop wale kabhi nahi hatate. Hataye gaye transformers ko chain ki lambai se gino aur suffix sums lo. Phir har sawaal ek lookup hai.

## Code likho

Input padho, `liveTransformers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:transformers-still-holding-a-s-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: sabse lambi chain ke bajaye pehle aayi chain se lambai tay kar dena.

**Cycle se bahar wale node ka expiry time hota hai: uski sabse lambi incoming chain.**
