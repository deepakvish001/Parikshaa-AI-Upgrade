## Samasya

**Taste pata ho to cook j ke dal banane ka chance nikalo.**

```text
Input     Output
3 4       1 3
2 1 1     9 17
10 40 0   -1
1 3 1 1   1 1
1 3 1 0
3 3 3 1
2 3 2 1
```

Sawaal 1 me namkeen weights 20, 40 aur 0 hain, to cook 1 ke paas 60 me se 20, yaani `1 3`. Cook 1 aadhe din banata hai, par namkeen dal us se door ishara karti hai.

## Samasya samjho

- `w[i]` batata hai ki chakhne se pehle cook `i` kitni baar aata hai.
- `p[i]` batata hai ki is cook ki dal kitni baar namkeen hoti hai.
- `s = 0` ke liye chance `100 - p[i]` lo.

> **Note:** P(namkeen, cook j ho) aur P(cook j, namkeen ho) ek cheez nahi hain. Sawaal doosra poochta hai.

## Hal tak pahuncho

### Example 1: do cooks aur ek namkeen katori

Cook A 9 din kaam karta hai aur 10 percent bigaadta hai. Cook B 1 din aur 90 percent. 1000 dino me A 900 din banata hai aur 90 namkeen deta hai; B 100 din aur 90 namkeen. Namkeen katori B ki hone ka chance 180 me se 90, yaani aadha, 90 percent nahi.

**Kyun ye example?** Kam aane wala par zyada bigaadne wala cook aur zyada aane wala par kam bigaadne wala barabar nikalte hain.

### Brute force

Har sawaal me `l` se `r` tak saare cooks ke weights jodo. Limits par ye karib 1000000000 additions hain.

### Optimal

Bayes se chance `w[j] * t[j]` bhaag duty wale cooks ke `w[i] * t[i]` ka total hai, jahan `t` yaani `p` ya `100 - p`; `w` ka total aur 100 kat jaate hain. Dono taste ke running totals rakho, har sawaal me subtract karo aur gcd se reduce karo.

## Code likho

Input padho, `whoCooked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-salty-dal-which-cook-run]]

Time complexity O(n + q log V) hai aur extra space O(n + q) hai.

Aam galti: `w` ko chhod kar sirf `p` milana. Isse bhool jaate ho ki kaunsa cook kitni baar rasoi me hota hai.

**Har wajah ko tolo: wo kitni aam hai, aur dikhi hui cheez ko kitna samjhati hai.**
