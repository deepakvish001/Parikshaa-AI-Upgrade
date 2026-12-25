## Samasya

**Zyada se zyada parcels batao jab har parcel apne size ya ek size bade locker me ja sake.**

```text
Input     Output
4         6
3 2 0 4
1 3 2 1
```

Size 1 ek parcel rakhta hai. Size 1 ke baaki do ko size 2 me jaana padta hai, jo apna bhi ek rakhta hai. Bacha hua size 2 parcel size 3 me jaata hai, aur size 4 ek rakhta hai. Total 6.

## Samasya samjho

- Size `i` ka locker sirf size `i - 1` aur `i` ke parcels le sakta hai.
- Jo parcel ek size upar wale lockers me bhi na aaye, wo hamesha ke liye bahar hai.
- Counts 10^9 tak hain aur sizes bahut hain, isliye total ko 64 bits chahiye.

> **Note:** Parcels ek ek karke rakhna mumkin nahi; sirf ginti maayne rakhti hai.

## Hal tak pahuncho

### Example 1: do bhare hue sizes

2 sizes lo, har ek me ek parcel aur ek locker. Dono apne size me aa jaate hain. Ab parcels 2 aur 1 lo, lockers 1 aur 1: size 1 ek rakhta hai, size 2 pehle ruka hua size 1 parcel leta hai, aur size 2 wala bach jaata hai. Dono tarah se 2 hi rakhe jaate hain.

**Kyun ye example?** Isse dikhta hai ki kaun bahar rahe ye badalne se kuch nahi ghatta, aur bharne ka kram sahi parcel ko intezaar me rakhta hai.

### Brute force

Wo parcel sizes chuno jo apne lockers se bandhe hain, baaki sizes ke saare parcels gino, aur sabse chhota aisa bound lo. Ye 2^k sets hain.

### Optimal

Size `i` par size `i - 1` ke ruke parcels ke paas koi aur mauka nahi, par size `i` wale abhi upar ja sakte hain. Isliye pehle ruke hue rakho. Phir khaali lockers me apne parcels rakho. Jo na aayein, wo agle size ke liye ruke parcels ban jaate hain. Jo ruke hue the aur na aaye, wo chhoot gaye. Sizes par ek pass kaafi hai.

## Code likho

Input padho, `maxStored` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcels-one-locker-size-up-run]]

Time complexity O(k) hai aur extra space O(1) extra hai.

Aam galti: har size pehle apne parcels se bharna, jisse ek hi mauke wale parcels bahar ho jaate hain.

**Pehle use do jiske paas doosra mauka nahi.**
