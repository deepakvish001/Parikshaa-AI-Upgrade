## Samasya

**Kisi group ke sabse chhote support ki sabse badi value, aur use paane wala sabse bada group nikaalo.**

```text
Input   Output
5 5     10 3
1 2 5
2 3 5
1 3 5
1 4 3
4 5 2
```

Sample 1 me students 1, 2, 3 weight 5 ka triangle banate hain. Baaki do halke pairs par latke hain aur pehle nikal jaate hain.

## Samasya samjho

- Sirf wahi pairs ginte hain jinke dono students group me hain.
- Group ka connected hona zaroori nahi, to do barabar groups milkar ek bada group hain.
- Koi pair na ho to har support 0 hai aur poora hostel jawab hai.

> **Note:** Kisi student ko hatane se baaki ka fayda kabhi nahi hota, unka support sirf ghat sakta hai. To sawal ye hai ki kise hatana hi padega.

## Hal tak pahuncho

### Example 1: kamzor hub aur strong pair

Pairs 1-2 weight 1, 1-3 weight 1, 1-4 weight 1 aur 4-5 weight 6 lo. Students 2 aur 3 ke paas 1 page hai, wo nikalte hain. Ab student 1 ke paas 1 hai, wo bhi nikalta hai. Students 4 aur 5 ke paas 6 rehte hain, to jawab 6 2.

**Kyun ye example?** Student 1 ke partners student 5 se zyada hain, phir bhi strong jodi 4-5 hai.

### Brute force

Students ka har set try karo. 40 students par hi ek trillion sets ho jaate hain.

### Optimal

Maano u sabse kamzor student hai, support s ke saath. u wale kisi bhi group ki strength zyada se zyada s hai, kyunki uske supports poore set se bade nahi ho sakte. To u wala best group poora set hi hai, strength s ke saath. u ko hatao, uske partners update karo aur dohrao. Ab tak ka sabse bada s jawab hai. Wo pehli baar jis set me aata hai, us strength ke saare groups usi ke andar hain, to wahi sabse bada hai.

## Code likho

Input padho, `bestGroup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:notes-group-weakest-member-get-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: students ko bas ek baar sort karna, ya pages ki jagah partners ginna.

**Sabse kamzor member ko hatate jao, best group raaste me mil jaata hai.**
