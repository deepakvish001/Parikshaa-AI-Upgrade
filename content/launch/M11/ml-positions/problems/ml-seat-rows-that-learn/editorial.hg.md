## Samasya

**Har asli token mein sahi seat ki row jodo, aur har token ka gradient usi row ko wapas bhejo jo usne use ki.**

```text
Input     Output
1         5.000000 5.000000
2 3 2 4   1.100000 1.000000
0 1 1     2.200000 2.000000
1 1 1     3.100000 1.000000
5 5       4.200000 2.000000
1 0       5.300000 3.000000
2 0       4.000000 40.000000
3 0       6.000000 60.000000
4 0       5.000000 50.000000
5 0       0.000000 0.000000
0.1 1
0.2 2
0.3 3
0.4 4
9 9
1 10
2 20
3 30
4 40
5 50
```

Do texts mein 2 aur 3 asli tokens hain. Seat 0 aur 1 do do baar use hoti hain, seat 2 ek baar aur seat 3 kabhi nahi, isliye `D` mein do ka jod, do ka jod, ek vector aur phir zeros hain.

## Samasya samjho

- Seat asli tokens ko ginti hai, rakhi hui row ki jagah ko nahi.
- Batch kitna bhi bada ho, `D` ka shape `P` jaisa hi hai.
- Padding dono mein se kisi step mein nahi aati.

> **Note:** Row 0 har text use karta hai aur baad ki rows sirf lambe texts. Isiliye seekhi hui table ki aakhri rows aksar kam trained rehti hain.

## Hal tak pahuncho

### Example 1: do chhote texts

Masks 0 1 1 aur 0 0 1 hain; gradients padding par 4, pehle text mein 1 aur 2, doosre mein 5. Seats 0 aur 1 hain, phir 0. Row 0 ko 1 + 5 = 6 aur row 1 ko 2 milta hai.

**Kyun ye example?** Dono texts ek hi jagah khatam hote hain par alag jagah se shuru, phir bhi row 0 baantte hain.

### Brute force

Texts, jagahon aur numbers par teen loops, seat ke liye ek counter ke saath. Sahi hai aur jaanchna aasan, par asli batch ke liye dheema.

### Optimal

Mask ka row ke saath `cumsum`, minus 1, har asli token ki seat hai. Mask se sirf asli jagahein lo. Wahan `P[seats]` jodo, aur gradients `np.add.at(D, seats, G[mask])` se jama karo.

## Code likho

Input padho, `add_seats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((B·T + L)·d) hai aur extra space O((B·T + L)·d) hai.

Aam galti: `D[seats] += G[mask]` likhna. NumPy purani rows ek baar padhta hai, jodta hai aur wapas likhta hai, isliye ek seat ke saare tokens mein se sirf aakhri ginta hai.

**Jo row kai baar use hui, use apne saare gradients milne chahiye.**
