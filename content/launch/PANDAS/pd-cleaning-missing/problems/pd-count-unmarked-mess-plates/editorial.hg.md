## Samasya

**Series mein kitne numbers missing hain?**

```text
Input       Output
2           3
5           1
2 - 1 - -
2
- 3
```

Pehla register `2 - 1 - -` hai: paanch mein se teen jagah dash hai, isliye jawab 3 hai. Doosre register mein ek dash hai.

## Samasya samjho

- Input ka dash Series mein `NaN` ban jaata hai.
- `0` asli value hai: kisi ne use likha hai.
- Register khaali bhi ho sakta hai, tab jawab 0 hai.

> **Note:** missing aur zero do alag cheezein hain, aur mess ka bill dono ko alag maanega.

## Hal tak pahuncho

### Example 1: ek zero aur ek blank wala register

Entries `0`, `-`, `4` lo. Series mein `0.0`, `NaN`, `4.0` hai. Har value par `isna` poochho to False, True, False milta hai. Inhe jodo, True ko 1 aur False ko 0 maan kar, to 1 aata hai. Zero nahi gina gaya, aur blank gina gaya.

**Kyun ye example?** isme dono milte-julte cases saath hain, likha hua zero aur kuch bhi na likha hona.

### Brute force

Raw entries ko ek-ek karke dekho aur har dash par ek jodo. Ye sahi hai aur ek hi baar chalta hai, par asli kaam mein data pehle se Series hota hai, aur us par Python loop likhna lamba aur slow hai.

### Optimal

`plates.isna()` True aur False ki nayi Series deta hai, True theek wahan jahan value missing hai. `sum` unhe jodta hai aur True 1 gina jaata hai. `int` lagao taaki seedha number lautey. Yahan `==` kaam nahi karta, kyunki `NaN == NaN` False hota hai, isliye comparison kuch nahi dhoondhta.

## Code likho

Input padho, `count_blank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `count` use karna, jo maujood values ginta hai, ya blanks ko 0 se bhar kar zero ginna.

**Jo missing hai use dhoondhne ke liye `isna` poochho; `==` se kabhi compare mat karo.**
