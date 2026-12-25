## Samasya

**Uthane aur rakhne ka aisa order chuno ki chalne ka time sabse kam ho.**

```text
Input       Output
2 5 0 3 2   28
2 6 3
5 1 2
```

Dono saaman saath aa jaate hain, kyunki 3 + 2 = 5. Pemba upar jaate hue dono uthata hai, pehla 6 par rakhta hai, aur doosra utarte hue rakhta hai.

## Samasya samjho

- Saaman `a[i]` par uthta hai aur `b[i]` par rakha jaata hai; uska wazan sirf beech me ginta hai.
- `x` se `y` ka time upar jaate hue `(y - x) * up` hai aur neeche `(x - y) * down`.
- Aakhri saaman rakhne ke baad wo kahin bhi ruk sakta hai.

> **Note:** `k` zyada se zyada 8 hai, to kul 16 kaam hain: 8 uthane ke aur 8 rakhne ke.

## Hal tak pahuncho

### Example 1: do bhaari saaman

Tokri me 5 kg aata hai aur do saaman 3 kg ke hain, ek 1 se 10 aur doosra 2 se 9. Dono saath lena allowed nahi, to doosra uthane se pehle ek rakhna padega.

**Kyun ye example?** Yahi do saaman 2 kg ke hote to safar saath ho jaata. Wazan ki limit best order badal deti hai.

### Brute force

16 kaamon ka har order try karo. Limit tight na ho to karib 8 · 10^10 orders hain.

### Optimal

Kuch kaam ho jaane ke baad sirf do baatein matter karti hain: har saaman ki haalat, aur Pemba kahan hai. Saaman intezaar me (0), tokri me (1) ya pahuncha hua (2) hota hai, to haalat ek base-3 number banati hai jiski `3^k` values hain. Wo jahan hai, wo uske aakhri kaam ki jagah hai. Kisi state se intezaar wala saaman uthao agar tokri ka wazan ijazat de, ya tokri wala rakho. Har move ek digit badhata hai, to number sirf badhta hai aur seedha badhta loop sahi order deta hai. Jawab wahan ka sabse kam time hai jahan saare digits 2 hain.

## Code likho

Input padho, `fastestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-basket-pickups-on-one-h-run]]

Time complexity O(k² · 3^k) hai aur extra space O(k · 3^k) hai.

Aam galti: ek baar me ek saaman le jaana, ya hamesha sabse paas wali kaam ki jagah jaana. Dono ye chhod dete hain ki lamba pehla kadam ek poori chadhai bacha sakta hai.

**Intezaar, tokri me, ho gaya: har cheez ki teen haalat ko base 3 chahiye.**
