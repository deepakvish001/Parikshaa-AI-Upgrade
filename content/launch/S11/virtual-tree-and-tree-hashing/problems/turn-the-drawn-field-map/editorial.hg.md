## Samasya

**Har pair ke liye batao ki ek drawing ko bina palte, ghuma kar aur rename karke doosri banaya ja sakta hai ya nahi.**

```text
Input     Output
2         YES
7         NO
3 2 3 5
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
3 5 2 3
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
7
3 2 3 5
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
3 3 2 5
1 1
2 1 4
1 3
3 1 6 7
1 5
1 5
```

Pair 1 ke centre par clockwise circle wahi hai, bas shuruaat alag. Pair 2 me circle ulta chalta hai.

## Samasya samjho

- Padosiyon ki list ek circle hai: wo kahan se shuru hoti hai, matlab nahi rakhta.
- Uski disha matter karti hai: ulta karna palatna hai.
- Junction numbers ka koi matlab nahi.

> **Note:** Junction par sirf ek ya do tracks hon to circle aur uske mirror me farak nahi.

## Hal tak pahuncho

### Example 1: centre ke neeche chhupa palatna

Centre ki teen alag shaakhayein hain, aur unme se ek do alag bahon wale fork par khatam hoti hai. Fork ki dono bahein badalne se centre ka circle size se waisa hi dikhta hai, par wo shaakh ab bachche ulte order me padhti hai, to drawings alag hain.

**Kyun ye example?** Order har junction par matter karta hai, sirf centre par nahi.

### Brute force

Har drawing ko har junction aur har shuruaati padosi se padho aur sabse chhota text rakho. Ek pair ke liye `O(n²)`.

### Optimal

Tracks bachane wala rename centre ko centre par hi bhejta hai, aur tree ke ek ya do centre hote hain. Leaves chheel kar unhe dhoondho. Centre par root karo. Kisi aur junction ke liye parent ke baad wali clockwise list bachchon ka fixed sequence hai, to equal sequences ko equal numbers do, neeche se upar, dono drawings ke liye ek hi dictionary se. Centre ka koi parent nahi, to uski list circle hai: do pointers se linear time me uska sabse chhota rotation nikaalo. Drawing ka code uske centres ke results me sabse chhota hai, aur codes barabar hon to drawings match karti hain.

## Code likho

Input padho, `sameDrawing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turn-the-drawn-field-map-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bachchon ko sort kar dena, jaise aam tree shape ke liye karte hain. Isse wahi order kho jaata hai jiske baare me sawaal hai.

**Parent circle ko line bana deta hai; sirf root ko sabse chhota rotation chahiye.**
