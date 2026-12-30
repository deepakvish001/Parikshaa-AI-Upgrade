## Samasya

**Checks ke har round ke baad batao ki shops ko kaunsa region serve kare: bimaar region jaldi chhodo aur dheere wapas aao.**

```text
Input          Output
11             0 home
300 20 30 60   10 home
0 120 90       20 home
10 x 90        30 second moved
20 450 95      40 second
30 x 100       70 second
40 200 90      80 second
70 210 90      90 second
80 x 90        110 second
90 180 90      120 home moved
110 190 90
120 170 90
```

`home` 20 bad seconds ke baad 30 par chhoda jaata hai. 40 par wo phir good hai, par hold aur ek aur bad check shops ko 120 tak `second` me rakhte hain.

## Samasya samjho

- Bad check ek pal ka sach hai. Bad run move karne ki wajah hai.
- Bahut der se aaya jawab na aane jitna hi bura hai: dukaandaar haar maan chuka hai.
- Dono moves ek jaise nahi. Escape shops ko bachata hai, return sirf cheezein wapas jagah par rakhta hai.

> **Note:** Dono regions bad hon to koi achha chunaav nahi hai. Rukne ka kuch nahi lagta, aur move karne par login lagta.

## Hal tak pahuncho

### Example 1: hold ke andar escape

`bad_for` 4, `good_for` 10, `hold` 100 lo. Shops 50 par `second` par gayin. `second` 60 aur 64 par bad hai, aur 64 par `home` good hai. Bad run 4 seconds chala, isliye shops 64 par `home` jaati hain, jabki hold 150 par khatam hota hai.

**Kyun ye example?** Har move ko rokne wala hold shops ko 86 seconds aur ek band region me rakhta.

### Brute force

Saare rounds rakho aur aakhri se peeche chal kar har run ki shuruaat dhoondo. 3000 rounds par ye har round me 3000 kadam ho sakta hai.

### Optimal

Har region ki kism aur wo second rakho jab wo kism shuru hui; inhe sirf tab badlo jab check doosri kism ka ho. Serve karta region aur aakhri move ka second rakho. Doosra region abhi bad ho to ruko: koi move sahi nahi ho sakta. Warna pehle escape dekho, phir return.

## Code likho

Ek `Router` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per round hai aur extra space O(1) hai.

Aam galti: Dono moves ke liye ek hi niyam likhna. Wo tez ho to har kuch minutes me fail hota region shops ko idhar udhar ghaseetta hai. Dheema ho to koi samay par nahi bachta.

**Museebat se jaldi bhaago, ghar dheere lauto, aur kabhi doosri aag me mat kudo.**
