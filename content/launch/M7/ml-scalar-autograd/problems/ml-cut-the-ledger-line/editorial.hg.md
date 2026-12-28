## Samasya

**Har guess aur agle guess se bane target ke beech ka mean squared miss banao, jisme targets ke raste koi slope na jaaye.**

```text
Input   Output
1       5.000000 0.000000 -10.000000 -8.000000
2
2 0 0
1 2
3 1
```

Dono guesses 0 hain, isliye misses -3 aur -1 hain aur loss 5 hai. w ka slope har miss ko ek baar leta hai, uske apne guess ke raste: -10.

## Samasya samjho

- Cut ho ya na ho, loss ki value wahi rehti hai; sirf slopes badalte hain.
- Aakhri target ek plain number hai, kyunki uske baad koi guess nahi.
- Beech ka har guess do baar kaam aata hai, ek baar seekhne ke liye aur ek baar target ke roop mein.

> **Note:** Baad ke guess se pehle ka guess seekhna un models mein aam hai jo khel kar seekhte hain. Cut na ho to wo target ko bigaad kar loss kam kar sakte hain.

## Hal tak pahuncho

### Example 1: do legs aur ek weight

Maan lo guesses 4w aur 2w hain, w = 0.5, aur leg 3 minute ki. Guess 2, target 3 + 1 = 4, miss -2. Cut ke saath w ka slope 2 * -2 * 4 = -16 hai. Bina cut ke target 4 * 2 = 8 wapas bhejta hai, aur sum -8 hai.

**Kyun ye example?** Dono raston ke sign ulte hain, isliye cut na hone par seekhna dheema hota hai aur kabhi ulta bhi ho jaata hai.

### Brute force

Engine ko bhool jao: targets ko numbers ke roop mein nikaalo aur tanh ke slopes haath se code karo. Ye utna hi tez hai, par model badla to haath ka kaam phir se.

### Optimal

Slope ek entry se uske parents tak jaata hai. Jis entry ke parents nahi, wahan rasta khatam. Isliye `cut` value ko ek nayi leaf mein copy karta hai. Saare guesses ek baar banao; target mein cut copy lo, square mein khud guess. Baaki wahi normal wapasi hai.

## Code likho

Input padho, `coach_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Purani entry ke parents hata dena. Use apne square mein abhi kaam aana hai, aur tab sirf pehla guess seekhta hai.

**Us copy ko cut karo jo target banti hai, us guess ko kabhi nahi jise seekhna hai.**
