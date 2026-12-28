## Samasya

**Di hui rank ka koi bhi sudhaar data par jo sabse kam loss pa sakta hai, wo nikaalo.**

```text
Input     Output
1         3.000000000 1.500000000 0.833333333
3 2 2 3
3 0
0 1
0 0
6 3
2 5
1 2
1 1
2 3
0 1 2
```

Poore sudhaar ki rows (1, 0) aur (0, 2) hain. Usme bada number 2 hai, par outputs mein 3 ko hatane se 9 ka faayda hai aur 2 ko hatane se sirf 4 ka, isliye rank 1 pehli row par lagti hai.

## Samasya samjho

- Rank ki limit sirf sudhaar par hai; `W0` plus sudhaar ki rank kuch bhi ho sakti hai.
- Loss saare `n · q` numbers ka mean hai.
- Residual ka jo hissa `X` ke span se bahar hai wo har jawab mein rehta hai, bina rank limit ke bhi.

> **Note:** Ek linear layer par LoRA ke liye ye number farsh hai: training iske paas aa sakti hai par neeche kabhi nahi ja sakti.

## Hal tak pahuncho

### Example 1: ek bada input aur ek chhota

Do inputs, (10, 0) aur (0, 1), badlaav (10, 0) aur (0, 5) chaahte hain. Poore sudhaar ke diagonal par 1 aur 5 hain. Use rank 1 tak kaatne par 5 bachta hai aur loss 100 rehta hai. 1 ko rakhne par sirf 25 rehta hai.

**Kyun ye example?** Isse dikhta hai ki weights mein bada hona outputs mein bada hona nahi hai.

### Brute force

Har poochhi gayi rank ke liye gradient steps se sudhaar train karna dheema hai aur jaldi ruk bhi sakta hai. Exact fractions aur Jacobi rotations sahi value dete hain par 80 columns par bahut der lagate hain.

### Optimal

R yaani Y − X·W0 aur P yaani X ke columns ke span par projection. XΔ usi span mein hai, isliye loss ‖R − PR‖² plus ‖PR − XΔ‖² hai. PR ke sabse paas rank r ki matrix uski singular values kaatne se milti hai. Us matrix ke columns span mein hi rehte hain, isliye wo rank r tak ke kisi Δ ke liye XΔ ke barabar hai: bound mil jaata hai. Baaki hai pehli r ke baad wali singular values ke squares ka sum. Basis X ki SVD se lo aur jin directions ki singular value rounding tak zero hai unhe chhod do. Is basis mein PR chhoti matrix hai, aur tail sums ki ek list har rank ka jawab deti hai.

## Code likho

Input padho, `least_losses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n·p·min(n, p) + n·p·q + p·q·min(p, q)) hai aur extra space O(n·(p + q)) hai.

Aam galti: Bina limit wale best sudhaar ki singular values kaat dena. Wo weights ki doori ke liye best hai, outputs ki doori ke liye nahi.

**Chhote sudhaar ko wahin naapo jahan loss naapa jaata hai: outputs mein.**
