## Samasya

**Jab koi na bataye ki numbers ke kitne jode hain, to unhe kaise padhein aur batayein ki padhna kyun ruka?**

```text
Input   Output
12 15   entries=3 total=60 average=20.00 stop=end
7 40
31 5
```

Pehli teen calls `12 15`, `7 40` aur `31 5` padhti hain, aur har ek 2 lautati hai. Chauthi call ko kuch nahi milta aur wo `EOF` lautati hai. 3 entries ka jod 60 hai.

## Samasya samjho

- Koi `n` nahi hai: input khatam hone ka ekmatra ishaara `scanf` ki return value hai.
- Entry tabhi ginti hai jab uske dono numbers aa jaayein.

> **Note:** word par `scanf` fail ho to wo word input mein hi intezaar karta hai, isliye dobara poochhne par wahi failure milta hai.

## Hal tak pahuncho

### Example 1: beech mein kata register

`3 8 11 stop 2 2` lo. Pehli call 3 aur 8 rakhti hai aur 2 lautati hai. Doosri 11 rakhti hai, phir `stop` milta hai jo number nahi hai, aur wo 1 lautati hai. To 1 entry hai jiska total 8 hai, aur wajah `half` hai. Aakhri do numbers tak koi nahi pahunchta.

**Kyun ye example?** isse dikhta hai ki 1 lautna na safalta hai, na input ka ant.

### Brute force

Tum har cheez ko string ki tarah padh kar uske characters jaanch sakte ho. Chalta hai, par ye wahi kaam dobara karna hai jo `scanf` pehle se karta aur batata hai.

### Optimal

Loop ki condition mein `scanf("%d %d", &room, &minutes)` call karo aur result `got` mein rakho. Sirf `got` 2 ho tabhi entry gino aur minutes jodo. Loop ke baad `EOF` matlab input saaf khatam hua, 1 matlab room bina minutes ke, aur 0 matlab room ki jagah word. Jod ke liye `long long` lo, kyunki kai badi values `int` ki limit paar kar deti hain.

## Code likho

Input padho, `read_register` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: `while (scanf(...) != EOF)` likhna. Word par `scanf` baar baar 0 lautata hai, aur loop kabhi khatam nahi hota.

**`scanf` ke result ko hamesha maangi gayi values ki ginti se milao.**
