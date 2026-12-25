## Samasya

**Aise candidates gino jo baaki `u` parchiyon ke baad bhi sabse strictly neeche reh sakte hain.**

```text
Input     Output
4 5       2
7 3 4 9
```

Votes 3, 4, 7, 9 aur 5 parchiyan hon to 3 wale ko kuch nahi chahiye, aur 4 wale ko 3 par 2 parchiyan. 7 wale ko 3 par 5 aur 4 par 4 chahiye, jo bahut zyada hai.

## Samasya samjho

- Har candidate alag se test hota hai, isliye alag candidates parchiyan alag tareeke se bhar sakte hain.
- Jise test kar rahe ho use koi parchi mat do, kyunki uska vote kabhi madad nahi karta.
- Bachi hui parchiyan kisi bhi doosre ko ja sakti hain.

> **Note:** Aakhri sthaan par barabari nahi chalti, isliye baaki logon ko ek vote zyada tak jaana hai, barabar tak nahi.

## Hal tak pahuncho

### Example 1: beech me barabari

Votes 2, 5, 5 aur 4 parchiyan lo. 2 wale ko kuch nahi chahiye. Kisi 5 wale ke liye 2 ko 6 tak jaana hai, yaani 4 parchiyan, aur doosre 5 ko 1 aur. Kul 5 parchiyan, jo 4 se zyada hain. To sirf ek candidate chalta hai.

**Kyun ye example?** Isse dikhta hai ki barabar votes wale bhi ek-ek parchi maangte hain.

### Brute force

Har candidate ke liye har doosre ki zarurat jodo. Ye sahi hai par 10^5 candidates par lagbhag 10^10 steps leta hai.

### Optimal

Parchiyan sirf unhe chahiye jinke votes `x` ya kam hain, jahan `x` test wala total hai. Sort karne par ye ek prefix bante hain. Usme `k` log aur sum `s` ho, to sabko `x + 1` tak laane me `k * (x + 1) - s` lagta hai. Test wala candidate bhi isi prefix me hai aur formula me 1 leta hai, to 1 ghatao. Phir `u` se milao.

## Code likho

Input padho, `possibleLast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:who-can-still-finish-alone-las-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sorted order me sirf pehle wale candidates lena, jisse baad me aane wale barabar votes wale chhoot jaate hain.

**Kisi ek ko strictly aakhri rakhna ho to use kuch mat do aur jo upar nahi hain un sabko upar uthao.**
