## Samasya

**Post 1 se end post tak ki har wo walk left se right list karo jiske points ka sum `target` hai.**

```text
Input       Output
5 11        2
5 4 6 2 7   5 4 2
2 3         5 6
4 5
0 0
0 0
0 0
```

Teen walks ka score 11, 16 aur 11 hai. To do match karti hain, aur post 1 par left mudne wali pehle print hoti hai.

## Samasya samjho

- `val[i]` post `i` ke points hain, aur `left[i]`, `right[i]` uske neeche ki posts hain.
- Walk tabhi ginti me aati hai jab wo aisi post par khatam ho jiske dono taraf khaali hon.
- Koi match na ho to output sirf `0` hai.

> **Note:** Points negative ho sakte hain, isliye `target` se upar gaya total wapas neeche aa sakta hai.

## Hal tak pahuncho

### Example 1: ek walk jo neeche jaati hai aur lautti hai

Post 1 par 2 points, left post 2 par 6 aur right post 3 par 1 lo, aur target 3. Post 2 par jao: list 2 6 hai, need -5 hai, match nahi. Post 2 hatao. Post 3 par jao: list 2 1 hai aur need 0 hai, to copy save karo. Post 3 hatao, phir post 1.

**Kyun ye example?** Ek hi list dono walks ke kaam aati hai, kyunki post 3 jodne se pehle post 2 hata di jaati hai.

### Brute force

Har end post se post 1 tak chadho, points jodo, aur match wali walks ko unke mod se sort karo. 5000 posts wale tede shape me upar ki posts hazaron baar dobara padhi jaati hain.

### Optimal

Ek baar depth first neeche chalo, left pehle phir right. Saath me `need` yaani abhi chahiye points, aur abhi ki posts ki ek list rakho. End post par `need = 0` ho to list ki copy jawab me daalo. Lautte waqt aakhri post hata do. Left pehle chalne se bina sorting ke sahi kram milta hai.

## Code likho

Input padho, `pathSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-village-fair-point-wal-run]]

Time complexity O(n + s), s is the length of the output hai aur extra space O(h) hai.

Aam galti: list khud save karna. Wo baad me badalti hai, aur ant me har saved walk khaali hoti hai.

**Neeche jaate waqt jodo, leaf par copy karo, upar aate waqt hatao.**
