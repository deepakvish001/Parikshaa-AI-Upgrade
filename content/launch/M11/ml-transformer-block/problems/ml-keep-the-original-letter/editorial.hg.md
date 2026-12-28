## Samasya

**Wahi layers input wapas jod kar aur bina jode chalao, aur dono results ke saath har layer ke baad bacha signal batao.**

```text
Input   Output
1       0.431808 -0.290834
2 1 2   2.360180 -3.623183
1 -2    0.890830 0.520618
0.5 0   3.124770 4.324107
0 0.5
1 1
0 1
```

Pehla note lagbhag 0.46 aur -0.76 hai. Do desks ke baad office A ka norm lagbhag 0.52 hai aur office B ka lagbhag 4.32, jo shuruaat ke 2.24 se zyada hai.

## Samasya samjho

- Norms ki row 0 us office ki hai jo chitthi phenkta hai, row 1 us ki jo rakhta hai.
- Norm poori table par hai, har shabd par alag nahi.
- Dono offices ke matrices wahi hain, par desk 1 ke baad unke inputs alag hote hain.

> **Note:** Training mein gradient isi raaste se wapas aata hai, isliye juda hua input shuruaati layers ka gradient bhi zinda rakhta hai.

## Hal tak pahuncho

### Example 1: ek number, kamzor desks

x = 2 lo aur weight 0.1 wali do desks. Office A: tanh(0.2) = 0.1974, phir tanh(0.0197) = 0.0197. Office B: 2 + 0.1974 = 2.1974, phir 2.1974 + tanh(0.2197) = 2.4136.

**Kyun ye example?** Do kamzor desks ke baad office A mein sirf sauvaan hissa bacha, jabki office B ne kuch nahi khoya.

### Brute force

Desks, shabdon, outputs aur inputs par loops. Ye seedhi paribhasha hai, par Python har product akele chalata hai.

### Optimal

Do tables lekar desks par ek baar chalo. Har desk par uske matrix se guna karo, tanh lagao, aur office B mein aayi hui table jodo. Har kadam ke baad squares ke jod ka root lo. Desks ek saath nahi ho sakti, kyunki har ek ko pichhla result chahiye; shabd ek saath ho sakte hain.

## Code likho

Input padho, `two_stacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L T d^2) hai aur extra space O(T d) hai.

Aam galti: `b += ...` likhna jab `b` abhi input array hi hai. Input badal jaata hai, aur usse shuru hone wali har cheez bhi.

**x + f(x): note judta hai, chitthi rehti hai.**
