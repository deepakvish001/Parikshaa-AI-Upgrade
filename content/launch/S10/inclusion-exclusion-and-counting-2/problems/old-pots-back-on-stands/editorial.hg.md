## Samasya

**Wo tareeke gino jinme theek r purane gamle apne stand par hon.**

```text
Input   Output
3 2 0   3
```

Koi purana gamla ghar nahi ja sakta, yaani r = 0. Saare orders 3! = 6 hain. Kisi chune hue purane gamle ko ghar maan kar 2 · 2! = 4 orders hatao, aur dono ghar wala 1! = 1 order wapas jodo: 6 - 4 + 1 = 3.

## Samasya samjho

- Sirf purana gamla "ghar par" ho sakta hai.
- Naya gamla kahin bhi ja sakta hai.
- Jawab modulo 1000000007 me lete hain.

> **Note:** Agar r = m ho, to har purana gamla ghar par hai aur naye gamle azaad hain.

## Hal tak pahuncho

### Example 1: teen purane gamle aur koi naya nahi

n = 3, m = 3, r = 1 lo. Ghar jaane wala gamla chuno: 3 tareeke. Baaki do gamlon ko apne stand se bachna hai, aur uska 2! - 2 · 1! + 0! = 1 tareeka hai. To jawab 3 hai.

**Kyun ye example?** Naye gamle nahi hain, to ye wahi classic case hai jisme kuch bhi wapas nahi aata, haath se check ho jata hai.

### Brute force

Saare n! orders try karke gino. n = 12 par hi 479 million orders ho jaate hain.

### Optimal

Pehle r ghar wale purane gamle chuno: C(m, r). Bache n - r gamle aur stands, aur old = m - r purane gamle jinhe bachna hai. j chune hue purane gamle zabardasti ghar bhejo: C(old, j) choices aur (n - r - j)! orders. Inclusion-exclusion inhe +, -, + sign se jodta hai. n tak factorials aur inverse factorials se har term constant time me milta hai.

## Code likho

Input padho, `countPlacements` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:old-pots-back-on-stands-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: r gamle rakhne ke baad bhi sum m gamlon aur n stands par chalana. Dono ko r se chhota karna padta hai.

**Theek r fixed chahiye to pehle unhe chuno, phir baaki ko mana karo.**
