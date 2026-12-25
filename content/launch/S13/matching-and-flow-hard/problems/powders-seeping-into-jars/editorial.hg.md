## Samasya

**Wo pehla whole minute nikaalo jab tak saare powders jars me ho sakte hain.**

```text
Input   Output
4 2     2
6 1
4 2
3 3
2 2
9 1
6 2
```

Saare jars poore bharne honge. Jar 1 me 6 grams aate hain aur ek minute me zyada se zyada 3 grams, to ek minute kam hai. Do minutes me sab aa jaata hai, to jawab 2 hai.

## Samasya samjho

- Jar aur powder ki har jodi ki apni limit `k · t_i · s_j` hai.
- Agar jars kul milakar chhote hain, to zyada time se kuch nahi hota.
- Gram ke hisse chalte hain, par `k` whole hai.

> **Note:** Bada `k` sirf jagah badhata hai, isliye ek pehla sahi minute hota hai.

## Hal tak pahuncho

### Example 1: do patle jars

Do jars me 9-9 grams aate hain aur width 1 hai, teesre me 4 aur width 9. Powders 9, 9 aur 4 grams ke hain, fineness 1, 1 aur 9. Patle jars ko 18 grams lene hain. Fine powder zyada se zyada 4 deta hai. Baaki dono `2k` dete hain, to `4k ≥ 14` aur `k = 4`.

**Kyun ye example?** Har patla jar akela 3 minutes me bhar sakta hai. Dono saath me hi dikhate hain ki 4 chahiye.

### Brute force

Har `k` ke liye flow chalao. 30000 jars aur 30000 powders me 900 million jodiyan hain.

### Optimal

Sabse chhote cut se, `k` kaafi hai agar jars ke har set X ke liye `a(baaki) + min(b_j, k · s_j · T) ka jod ≥ b ka jod`, jahan `T` X ki width hai. Doosra hissa `T` me concave hai, isliye wo apni tangent lines ke neeche rehta hai. Ek line ke liye sabse kharab X me theek wahi jars hain jinka `a_i / t_i` slope se upar hai. Isliye sirf ratio ke prefixes kaam ke hain. Har prefix ke liye `k · T` nikaalo. Poore liye gaye powders `b_j / s_j` ke kram me pehle aate hain, aur ek pointer unhe dhoondh leta hai.

## Code likho

Input padho, `leastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:powders-seeping-into-jars-run]]

Time complexity O(n log n + m log m) hai aur extra space O(n + m) hai.

Aam galti: jars ko sirf size se sort karna, ya jars ko ek ek karke check karna.

**Sets par concave cost ratio ke kram ke kinaron par sabse kharab hoti hai.**
