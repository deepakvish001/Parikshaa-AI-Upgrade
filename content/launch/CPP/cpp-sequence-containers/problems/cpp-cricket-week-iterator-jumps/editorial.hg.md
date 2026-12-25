## Samasya

**Kisi hisse ka har k-va element kaise lete ho aur ant se bhi places kaise ginte ho?**

```text
Input               Output
6 2                 90 1 50
10 20 30 40 50 60   20 2 -1
1 6 2
2 4 5
```

Chhe matches par step 2 se places 0, 2 aur 4 judte hain, yaani 90. Place 4 ke baad ek match hai. Ant se doosra 50 hai. Agle sawaal mein hisse mein teen matches hain, 5 se kam, isliye teesra number -1 hai.

## Samasya samjho

- Places hisse ke andar 0 se gine jaate hain.
- Teesra number `last` se peeche ginta hai.
- `k` hisse se bahut bada ho sakta hai.

> **Note:** iterator `last` par ho sakta hai, par uske aage kabhi nahi.

## Hal tak pahuncho

### Example 1: aisi chhalang jo fit nahi hoti

Hissa 4, 9, 2, 6 lo aur `k = 3`. `it` 4 par shuru hota hai aur `sum = 4`. Chaar matches bache hain, aur 4, 3 se bada hai, to 6 par koodo aur `sum = 10`. Ab sirf ek bacha hai, to ruk jao. Baad mein zero matches hain. Ant se teesra `*(last - 3)` yaani 9 hai.

**Kyun ye example?** doosri chhalang vector se bahar chali jaati, aur doori ka check use rokta hai.

### Brute force

Saare places par chalo aur jahan `place % k == 0` ho unhe jodo. 2000 sawaalon ke liye 1000 places tak, yaani lagbhag bees lakh steps, jo theek hai.

### Optimal

Vector ke iterators random access hote hain, isliye `it + k`, `it += k` aur `last - it` sab ek step mein hote hain. `it + k < last` mat likho: ant ke paar ka iterator banana hi undefined behaviour hai. Uski jagah doori `last - it` ko `k` se compare karo. `last - k` tab safe hai jab pata ho ki `k <= last - first`. `std::array` teeno results ek saath lauta deta hai.

## Code likho

Input padho, `jumpReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n / k) hai aur extra space O(1) hai.

Aam galti: pehle door wala iterator banana aur baad mein check karna, ya `last` se ginte waqt ek ki galti.

**Pehle doori check karo, phir koodo.**
