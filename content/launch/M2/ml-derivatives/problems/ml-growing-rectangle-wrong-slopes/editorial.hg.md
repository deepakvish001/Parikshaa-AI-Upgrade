## Samasya

**Program ko theek karo taaki product aur quotient dono ki slope sahi aaye.**

```text
Input   Output
1       11.000000000 15.000000000 20.000000000
3       0.312500000 -3.750000000 0.000000000
3 5 4
2 0 1
4 2 0
1 3 5
```

Pehle pal area ki slope badhti lambai se 8 aur badhti chaudai se 3 hai, kul 11. Program ne dono slopes ko guna karke 2 diya tha.

## Samasya samjho

- `u` aur `v` size hain; `du` aur `dv` batate hain ki size kitni tezi se badalta hai.
- Chaudai 0 ho to shape number nahi hota, isliye uski slope `0.0` likhte hain.
- Whole number inputs ki slopes mein bhi decimals ho sakte hain.

> **Note:** Teen lakshan, teen alag galtiyan. Ek theek karo, phir chalao, phir agli par jao.

## Hal tak pahuncho

### Example 1: kaagaz ki sheet

Lo u = 6, du = 1, v = 2, dv = 3. Area ki slope 1·2 + 6·3 = 20. Shape number ki slope (1·2 − 6·3)/4 = −4: chaudai ke hisaab se sheet kam lambi hoti ja rahi hai.

**Kyun ye example?** Dono slopes mein wahi do products hain, 2 aur 18, ek baar jode gaye aur ek baar ghataye gaye.

### Brute force

Har side ko value plus slope guna chhota step likho, haath se guna karo aur step ke aage ka number padho. Sahi hai par dheema, ek baar mein ek pal.

### Optimal

Chhote step h mein area `du·h·v` ki patti, `u·dv·h` ki patti aur `h²` wale kone se badhti hai. h se bhaag do to kona 0 ki taraf jaata hai. Quotient bhi aise hi chalta hai, minus sign aur neeche `v²` ke saath. Ye poore arrays par karo, sirf wahan jahan `v` 0 nahi hai, aur float arrays mein rakho.

## Code likho

Input padho, `area_and_shape_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `np.zeros_like(u)` `u` ka type bhi copy karta hai. Whole numbers par wo chupchaap 0.3125 ko kaat kar 0 kar deta hai.

**Product ki slope kabhi slopes ka product nahi hoti.**
