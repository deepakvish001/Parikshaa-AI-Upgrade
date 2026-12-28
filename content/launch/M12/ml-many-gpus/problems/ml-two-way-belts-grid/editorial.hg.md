## Samasya

**Load ko rows-first aur columns-first route mein aise baanto ki teeno phases milkar sabse pehle khatam hon.**

```text
Input       Output
1           1.000000000 9.000000000
2 2 2       0.693333333 77.333333333
2 1 1 3 0
1 100
```

Akela crate ek route par 8 seconds starts ke deta hai aur dono par kam se kam 12 deta; 100 crates mein le jaane ka time zyada bada hai, isliye dono tarah ki belts chalti rehti hain.

## Samasya samjho

- Phase utna lamba hai jitna uska dheema route.
- Pehle join ke baad crates ka sirf `1/b` ya `1/a` bachta hai.
- `x = 0` aur `x = 1` par ek route kuch nahi deta, apne starts bhi nahi.

> **Note:** Akele ek route se har phase mein ek tarah ki belt khaali khadi rehti hai. Do routes ek saath dono ko chalate hain, aur poora fayda yahi hai.

## Hal tak pahuncho

### Example 1: do routes wala ek phase

Maano ek phase ko route R par 30x + 2 seconds aur route C par 60(1 − x) + 5 seconds chahiye. Dono 90x = 63 par barabar hain, yaani x = 0.7, har ek 23 seconds. Agar baaki do phases 0.6 par barabar hain, to sabse achha share 0.6, 0.7 ya siron 0 aur 1 mein se ek hai.

**Kyun ye example?** Isse dikhta hai ki starts barabari ke point ko speeds ke seedhe ratio 2/3 se kaise hataate hain.

### Brute force

Baareek grid par bahut saare shares aazmao. Chhah sahi digits ke liye 20,000 loads mein se har ek par ek million shares lagenge.

### Optimal

Har phase `x` mein do seedhi lines mein se badi hai. Aise teen shapes ka sum sirf barabari ke points par mudta hai aur usme ek ghaati hai, isliye sabse neechi jagah barabari ka point ya sira hai. Saare loads ke liye teeno points ek saath nikaalo aur unhe 0 aur 1 tak clip karo. Dono siron ko alag dekho, khaali route ke starts ke bina. Paanch mein sabse kam time jeetta hai.

## Code likho

Input padho, `split_the_load` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: Sirf phase 1 ko barabar karna. Jodne se phase 1 phase 3 se bhaari hota hai, isliye dono alag share chahte hain.

**Jab kharch seedhe tukdon se bana ho, to sirf kone dekhne hote hain.**
