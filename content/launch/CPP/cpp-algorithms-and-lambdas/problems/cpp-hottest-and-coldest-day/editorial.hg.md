## Samasya

**Dinon ke ek stretch mein sabse pehla thanda din aur sabse baad wala garam din kaunsa hai?**

```text
Input            Output
5 2              2 24 5 38
31 24 38 24 38   4 24 3 38
1 5
3 4
```

Din 2 aur 4 dono par 24 hai, isliye pehla wala, din 2, thanda din hai. Din 3 aur 5 dono par 38 hai, isliye baad wala, din 5, garam din hai.

## Samasya samjho

- Stretch `l` se `r` tak hai, dono milakar, ginti 1 se.
- Jawab poore record ka din number hai.
- Dono tie rules ulti disha mein hain.

> **Note:** iterator batata hai ki item kahan hai, sirf kya hai itna nahi.

## Hal tak pahuncho

### Example 1: dohraye mausam wala hafta

12, 8, 15, 8, 15, 10 lo aur din 2 se din 6 ka stretch. Range `begin() + 1` se shuru aur `begin() + 6` par khatam hoti hai. Sabse chhota 8 din 2 aur 4 par hai, to din 2. Sabse bada 15 din 3 aur 5 par hai, to din 5.

**Kyun ye example?** dono siron par tie hai, aur dono alag tarah se toot-te hain.

### Brute force

Stretch ko temperature aur din ke pairs mein copy karke sort karo. Pehla pair sabse pehla thanda din hai aur aakhri pair sabse baad wala garam din. Har sawaal par ek sort lagta hai.

### Optimal

`minmax_element(first, last)` range ko ek baar padhta hai aur iterators ka pair lautata hai. Standard kehta hai ki pehla sabse pehla chhota item hai aur doosra sabse aakhri bada item, yani bilkul dono tie rules. Range ka end aakhri item se ek aage hota hai, isliye `begin() + r`. Din number ke liye `temps.begin()` ghatao, stretch ka start nahi, aur 1 jodo.

## Code likho

Input padho, `report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: `min_element` aur `max_element` call karke baad wala garam din expect karna; `max_element` barabar items mein pehle par ruk jaata hai.

**Jaano ki barabar items mein se algorithm kaunsa lautata hai.**
