## Samasya

**Jab macro apna argument dohraaye aur do statics kabhi reset na hon to gate ka program kya print karta hai?**

```text
Input    Output
3        2 20 1 0
0 5 30   5 20 6 3
         30 31 32 8
```

Pehle student ka `x` 0 hai: token 1, 0 se bada hai, isliye macro `token()` ek baar aur call karta hai aur 2 dikhata hai.

## Samasya samjho

- Jo argument jeet-ta hai wo do baar chalta hai, doosra sirf ek baar.
- `t` aur `steps` dono ek student se agle tak chalte hain.

> **Note:** ye code well defined hai, kyunki `?:` chuni hui side shuru karne se pehle apna test poora karta hai.

## Hal tak pahuncho

### Example 1: haarne wala token

Maan lo chaar token use ho chuke hain aur agle student ka `x` 9 hai. `token()` 5 deta hai, jo 9 se bada nahi, isliye 9 dikhta hai aur doosra call nahi hota. Phir `k` 9 hai: `9 > 20` fail, `k` 10 ban jaata hai aur `top` 20.

**Kyun ye example?** haarne wala argument ek baar chalta hai, isliye alag students ke liye counters alag maatra mein badhte hain.

### Brute force

Program ko waisa hi copy karo. Lines sahi aati hain, par interview mein wajah batani hoti hai, isliye har macro ko `if` mein kholo.

### Optimal

`BIGGER(token(), x)` compare ke liye ek call hai, aur ek aur call tabhi jab pehla `x` se bada ho; dikhne wali value wahi doosra token hai. `BIGGER(k++, 20)` purane `k` ko compare karta hai; jeete to `top` ko us waqt ka `k` milta hai aur `k` phir badhta hai. `halvings` har `x` ki halvings ek aise total mein jodta hai jo kabhi saaf nahi hota.

## Code likho

Input padho, `gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * log x) hai aur extra space O(1) hai.

Aam galti: macro ko function samajhna aur har argument ek baar chalana.

**Macro ko aisa argument kabhi mat do jo kuch badalta ho.**
