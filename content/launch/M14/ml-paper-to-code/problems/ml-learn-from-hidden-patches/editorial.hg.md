## Samasya

**Masked autoencoder ka chhupe patches par loss nikalo, aur encoder ki rows aur saanjhi mask row ke gradients.**

```text
Input            Output
1                1 0
1 2 4 1 2 50 1   5.07378886
1 2 5 5          1.58094733
3 4 5 5          3.16189466
0.9 0.2
2
1
0
0
1 0.5
0 1
1 0 0 -1
```

Sirf patch 0 chhupa hai. Uske andaaze mein `e` ka weight 1 aur rakhi row ka weight 0.5 hai, isliye do gradients 3.1619 aur uska aadha hain.

## Samasya samjho

- `Z` ki row `r` us patch ki hai jiska noise `r`-th sabse chhota hai, image ke `r`-th rakhe patch ki nahi.
- Loss ka mean poore batch ke chhupe patches par hai.
- Mask row `e` kai jagah lagti hai, har image mein.

> **Note:** Yahan variance mein ginti se ek kam se bhaag dete hain, jabki NumPy ka `var` bina bataye poori ginti se bhaag deta hai. Chhota number root ke andar hai.

## Hal tak pahuncho

### Example 1: ek line mein teen patches

Noise 0.9, 0.5, 0.1 aur do rakhne hain: kram 2, 1, 0 hai. Isliye `Z` ki row 0 patch 2 ko, row 1 patch 1 ko, aur patch 0 ko `e` milta hai.

**Kyun ye example?** Yahan `Z` ka kram patch ke kram ka ulta hai, isliye baayein se bharne par do rows badal jaatin.

### Brute force

`Z` aur `e` ke har number ko thoda hilao aur loss dobara nikalo. Har number ke liye ek poora loss, asli batch mein hazaaron baar.

### Optimal

Kaatna matlab chhe axes mein reshape, beech ke do axes ki adla badli aur ek aur reshape. Noise ka stable sort rakhe numbers deta hai, aur unse index karke `Z` apni jagah lagta hai. Wapsi mein rakhe patches par error zero karo, 2 bata ginti se scale karo, daayein `A` ke transpose aur baayein `S` ke transpose se guna karo. Jin numbers ne `Z` ko rakha tha, wahi ab uska gradient padhte hain. `e` ka gradient saari chhupi jagahon ka sum hai.

## Code likho

Input padho, `mae_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B N (N d + D d)) hai aur extra space O(B N D) hai.

Aam galti: Ye sochna ki rakhe patches ko gradient nahi milta kyunki loss unhe chhod deta hai. Unhone chhupe patches ka andaaza lagane mein madad ki thi.

**Jis index ne aage jaate hue rows bikheri, wahi peeche aate hue unke gradients batorta hai.**
