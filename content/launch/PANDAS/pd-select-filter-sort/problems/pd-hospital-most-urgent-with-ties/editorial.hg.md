## Samasya

**k sabse urgent patients mein kaun hain, aakhri ke barabar walon ko mila kar?**

```text
Input      Output
1          2 bala chetan
4 2
asha 3
bala 9
chetan 5
divya 1
```

`k = 2` par 9 aur 5 do sabse badi urgency hain, aur 5 sirf ek patient ki hai, isliye sirf bala aur chetan bulaye jaate hain.

## Samasya samjho

- `k` patients ginta hai, alag urgency levels nahi.
- Jawab `k` se lamba ho sakta hai, aur table chhoti ho to chhota.
- Ek hi urgency ke andar aane ka order rehta hai.

> **Note:** cut par barabar urgency hi jawab ki length tay karti hai.

## Hal tak pahuncho

### Example 1: aakhri jagah par tie

Urgency 6, 9, 6, 2 lo aur `k = 2`. Badi se chhoti: 9, 6, 6, 2. Doosri value 6 hai, isliye 6 ya zyada wale sab bulaye jaate hain: pehle 9, phir 6 wale dono patients usi order mein jisme wo aaye.

**Kyun ye example?** do rows ke baad kaatne par barabar walon mein se ek bulaya jaata aur doosra ghar bhej diya jaata.

### Brute force

Sab patients ko stable sort se urgency ke hisaab se lagao, `k` number wali jagah ki urgency dekho, aur utni ya zyada wali har row rakho. In sizes par ye kaafi fast hai, par kai steps hain aur har step mein galti ho sakti hai.

### Optimal

`nlargest(k, "urgency", keep="all")` ye sab ek call mein karta hai. Wo sabse badi value se neeche ki taraf rows deta hai, barabar values ko unke asli order mein rakhta hai, aur k-th value repeat ho to usse share karne wali saari rows jod deta hai. Default `keep="first"` par jawab kabhi `k` rows se lamba nahi hota, yahi trap hai.

## Code likho

Input padho, `most_urgent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: sort ke baad `head(k)` lagana, ya `keep="all"` ke bina `nlargest`.

**Top-k likhne se pehle tay karo ki cut par tie ka kya hoga.**
