## Samasya

**Price rules ko functions banao aur unke kisi bhi run ko ek function mein jodo.**

```text
Input       Output
3 3         20 20
add 5       40 40
round 10    7 7
atmost 40
1 3 12
2 2 31
1 0 7
```

Price 12 `add 5` ke baad 17 hoti hai, phir 10 ke multiple tak upar round hokar 20, aur `atmost 40` use waisa hi chhodta hai. Doosra sawaal sirf rounding rule use karta hai, aur teesra koi rule nahi.

## Samasya samjho

- Rule ek value hai: array mein reh sakta hai aur doosre function ko diya ja sakta hai.
- Program list mein apna function jodta hai, isliye `chain` ko mile har function ko sach mein call karna hai.

> **Note:** `round` hamesha upar jaata hai ya wahi rehta hai; neeche kabhi nahi.

## Hal tak pahuncho

### Example 1: ek chhota route

Rules `atleast 30`, `add 4`, `round 25` aur price 10 lo. Pehla 30 deta hai. Doosra 30 par kaam karta hai, 10 par nahi, aur 34 deta hai. Teesra 34 ko 25 ke agle multiple 50 par le jaata hai. `round 25` pehle lagate to 25, phir 30, phir 34 milta, 50 nahi, isliye order matter karta hai.

**Kyun ye example?** har step saaf dikhata hai ki wo pichhle result se shuru hota hai.

### Brute force

Har rule ka kind aur number rakho aur har sawaal ke liye ek bade loop mein `if` se hisaab chuno. Ye kaafi tez hai, par program ka counting function koi kind aur number nahi hai, isliye wo is tarah nahi chalta.

### Optimal

`makeRule` kind ek baar dekhta hai aur `x` yaad rakhne wala chhota arrow function return karta hai. `chain` call hone par koi kaam nahi karta: wo ek aur function return karta hai jo price milne par array par loop chalata hai aur har baar price ko `rule(p)` se badalta hai. Khali array par loop kuch nahi karta, to price bina badle wapas aati hai. Ek sawaal mein slice ke har rule ka ek step lagta hai.

## Code likho

Input padho, `chain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: har rule ko original price par lagana, ya ulte order mein lagana.

**Jab functions values hain, to unhe jodna bas ek loop hai.**
