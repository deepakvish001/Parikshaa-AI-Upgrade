## Samasya

**Wo recipes dhoondho jinme saare needed words hain aur banned word nahi, aur gino ki isme kitne looks lage.**

```text
Input       Output
1           3 3 0 1 3
5 4 3       0 4 0 1 3 4
2 0 1       4 0
3 1 0 2
2 1 3
3 2 1 0
1 1
-1 2 0 1
3 1 1
2 3 2 0 1
```

Word 0 3 recipes mein hai aur word 1 5 mein. 3 se shuru karne par 3 looks lagte hain; 5 se shuru karte to 5 lagte.

## Samasya samjho

- List mein recipe ek hi baar hoti hai, chahe word usme kai baar likha ho.
- Do baar poocha gaya needed word ek hi word hai.
- Ban ant mein lagta hai aur uska koi look nahi.

> **Note:** Is ulti ki hui book ko inverted index kehte hain. Search engines isi par bante hain.

## Hal tak pahuncho

### Example 1: chhoti tiffin book

Word 0 recipes 1, 4, 6 mein hai, word 1 1, 2, 4, 5 mein aur word 2 0, 1, 2, 4, 6 mein. Kram hai 0, 1, 2. 1, 4, 6 ko word 1 ki list mein dekho: 3 looks, 1 aur 4 bachte hain. Unhe word 2 ki list mein dekho: 2 looks, dono bachte hain. Jawab hai 5 looks aur recipes 1, 4.

**Kyun ye example?** Doosra step pehle se sasta hai, kyonki sirf bachi hui recipes dekhi jaati hain.

### Brute force

Har sawaal ke liye har recipe padho. Book mein 100000 words aur 20 sawaal hon to ye 2 million steps hain, aur har naye sawaal ke saath badhta hai.

### Optimal

Recipes par badhte kram mein ek baar chalo aur recipe number ko uske har alag word ki list mein jodo. Lists sorted hi banti hain. Sawaal ke liye alag alag needed words ko list ki lambai aur word number se sort karo. Har agle word se pehle bachi recipes ki ginti looks mein jodo, phir sirf wahi rakho jo uski list mein hain. Banned wali sabse ant mein hatao.

## Code likho

Input padho, `search_recipes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W log W + looks · log n) hai aur extra space O(W) hai.

Aam galti: Word ke har dohraav par recipe ko list mein jodna. List lambi ho jaati hai, kram badal sakta hai, aur ek recipe do baar milti hai.

**Sabse kam milne wale word se shuru karo, phir jaanchne ko bahut kam bachta hai.**
