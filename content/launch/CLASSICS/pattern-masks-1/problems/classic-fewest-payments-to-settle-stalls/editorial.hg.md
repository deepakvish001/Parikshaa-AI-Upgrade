## Samasya

**Kam se kam payments nikaalo jinke baad har dukaan barabar ho.**

```text
Input    Output
3 2      2
1 2 10
1 3 5
```

Balances +15, -10 aur -5 hain. Inme koi do aapas me nahi katte, to teen dukaanon ka ek group hai jise do payments chahiye.

## Samasya samjho

- Record `a b x` me `a` ke balance me `x` judta hai aur `b` se `x` ghatta hai.
- Balance 0 wali dukaan ko koi payment nahi chahiye.
- Saare balances 0 hon to jawab 0 hai.

> **Note:** Payment kisi bhi do dukaanon ke beech ho sakti hai, to balances pata chalne ke baad purane records ka matlab nahi rehta.

## Hal tak pahuncho

### Example 1: ek list me chhupe do groups

Balances 7, -3, -4, 2, -2 lo. Pehle teen ka jod zero hai aur aakhri do ka bhi. Pehle group ko do payments chahiye aur doosre ko ek, kul 3, 4 nahi.

**Kyun ye example?** Sirf ek ulti jodi aasani se dikhti hai. Teen wala group batata hai ki sirf jodiyan kaafi nahi.

### Brute force

Pehli khuli dukaan lo, uske saath wala har zero sum group try karo aur baaki par yahi dohrao. 16 dukaanon ko groups me kaatne ke karib 10 billion tareeke hain.

### Optimal

s dukaanon ke jod 0 wale group ko s - 1 payments chahiye, to k khuli dukaanon aur g groups par jawab k - g hai. Har mask ka jod aur `groups[mask]` rakho. Use banane ke liye ek ek dukaan hatao aur chhote masks ka sabse bada `groups` lo. Mask ka jod 0 ho to 1 jodo, kyunki aakhri judi dukaan group band karti hai. Jod 64 bit me rakho.

## Code likho

Input padho, `fewestPayments` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fewest-payments-to-set-run]]

Time complexity O(m + 2^k · k), k ≤ 16 is the number of shops that are not even hai aur extra space O(2^k) hai.

Aam galti: hamesha sabse bade udhaar wale se sabse bade len wale ko dena. Isse do groups mil jaate hain aur ek payment badh jaati hai.

**Kam se kam payments ka matlab hai zyada se zyada aise groups jinka jod pehle se zero ho.**
