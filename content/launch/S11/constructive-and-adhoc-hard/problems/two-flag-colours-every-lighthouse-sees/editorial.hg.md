## Samasya

**Har route ko laal ya safed rango taaki do ya zyada routes wale sabse kam keepers ko ek hi rang dikhe.**

```text
Input   Output
5 6     WRWRWR
1 2
2 3
3 1
1 4
4 5
5 1
```

Lighthouse 1 par chaar routes hain aur baaki par do. 1 se shuru chhe routes ka ek band safar har doosre lighthouse par rang badalta hai, aur lambai even hai, to shuru wali jagah par bhi badalta hai.

## Samasya samjho

- Sirf do ya zyada routes wale lighthouses gine jaate hain.
- Routes kai alag hisson me ho sakte hain, aur har hissa apne aap rangta hai.
- Kai colourings optimal hain; checker sabko maanta hai.

> **Note:** Jo hissa odd routes wali akeli ring hai, wahan ek keeper naraaz hona majboori hai. Baaki har hissa poora khush ho sakta hai.

## Hal tak pahuncho

### Example 1: poonch wali ring

Routes 1–2, 2–3, 3–1 aur 1–4 lo. Lighthouses 1 aur 4 par ginti odd hai, to dono ko extra point 0 se jodo. Ek safar 0, 1, 2, 3, 1, 4, 0 hai. Iske steps baari baari rango to lighthouse 1 ko dono rang milte hain, aur 2, 3 ko bhi.

**Kyun ye example?** Extra point safar ko shuru aur khatam hone ki ek surakshit jagah deta hai.

### Brute force

Saari `2^m` colourings try karo aur naraaz keepers gino. Pachaas hazaar routes par ye namumkin hai.

### Optimal

Har route ek baar lene wala band safar har lighthouse me steps ke jodon me aata aur jaata hai. Rang baari baari hon to har jode me dono rang hain. Sirf aakhri aur pehle step ka joda rang dohra sakta hai. Saare odd lighthouses ko extra point se jodo, taaki har degree even ho. Pehla safar extra point se shuru karo, uske rang maayne nahi rakhte. Bina odd lighthouse wale hisse me chaar ya zyada routes wale lighthouse se shuru karo: uske paas ek aur joda hai jo dono rang dikhata hai. Sab par do hi routes hon to hissa ring hai, aur odd ring ek keeper khoyegi.

## Code likho

Input padho, `paintFlags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-flag-colours-every-lightho-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: safar kisi bhi lighthouse se shuru karna, jisse dohraya rang aise keeper par pade jiske paas doosra mauka nahi.

**Euler safar par rang badalte jao, aur uska jod wahan rakho jahan nuksaan na ho.**
