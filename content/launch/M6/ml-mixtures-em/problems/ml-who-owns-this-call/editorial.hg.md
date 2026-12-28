## Samasya

**Har awaaz ko weighted densities ke hisaab se chidiyon mein baanto, aur jodi hui densities ke logs ka sum nikalo.**

```text
Input       Output
1           -2.904096
2 1 2       0.500000 0.500000
1.00        0.880797 0.119203
0.00
0.50 0.50
0.00
2.00
1.00
1.00
```

Pehli awaaz dono chidiyon se barabar door hai, isliye shares barabar hain; doosri pehli chidiya par hai, jise uska 0.880797 milta hai.

## Samasya samjho

- Ek awaaz ke shares ka sum 1 hota hai.
- Weight 0 wali chidiya ka log weight minus infinity hai, aur uska `exp` saaf 0 hai.
- Score awaazon par ek sum hai, aur andar chidiyon ke sum ka log hai; dono sums ki jagah nahi badalti.

> **Note:** Bell curve ke aage wala factor zaroori hai. Patla curve apne centre ke paas ooncha hota hai, chauda curve neecha par door tak jaata hai.

## Hal tak pahuncho

### Example 1: aisi awaaz jo kisi chidiya se nahi milti

Maan lo ek row ke logs -1000, -1001 aur -1003 hain. -1000 ghatao: 0, -1 aur -3. `exp` ke baad 1, 0.367879 aur 0.049787, sum 1.417666. Shares 0.705385, 0.259496 aur 0.035119 hain, aur row ke sum ka log -1000 + 0.349013 hai.

**Kyun ye example?** In logs ka seedha `exp` teen zero deta hai, isliye ye walk wahi case dikhati hai jo chhote program ko todta hai.

### Brute force

Awaazon, chidiyon aur numbers par loop chalao, phir har chidiya ko har doosri se compare karo. Sahi hai par dheema: 5000 awaaz, 8 chidiya aur 8 numbers par plain Python mein paanch lakh se zyada chhote steps.

### Optimal

Broadcasting se log densities ki ek table banao, `n` rows aur `k` columns. Har row ka sabse bada entry ghatao, taaki sabse bada 0 ban jaaye aur `exp` poori row ko gayab na kar sake. Shares ke liye row ke sum se divide karo. Score mein us sum ka log aur ghataya hua entry judta hai.

## Code likho

Input padho, `share_calls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k d) hai aur extra space O(n k d) hai.

Aam galti: Denominator mein ek bahut chhota number jod dena. nan chala jaata hai, par door wali awaaz ke shares sab chidiyon ke liye 0 ho jaate hain, jo ab bhi galat hai.

**Logs mein compare karo, aur exp sirf farq par lagao.**
