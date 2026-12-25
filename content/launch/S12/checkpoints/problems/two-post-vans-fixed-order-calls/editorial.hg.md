## Samasya

**Do vans se saari calls kram me sabse kam kharche me poori karo.**

```text
Input        Output
3 1 3 0 10   6
2 9 3
```

A, phir B, phir A bhejne ka kharcha 2 + 3 + 1 = 6 hai, aur koi choice isse sasti nahi.

## Samasya samjho

- Vans ka per kilometre kharcha alag hai.
- Sirf abhi wali call ki van ki jagah pakki hai.
- Kharcha 2^31 se bada ho sakta hai.

> **Note:** Har call par akele greedy choice dono vans ko agli calls se door chhod sakti hai.

## Hal tak pahuncho

### Example 1: chhota alternation

Vans 0 aur 10 par hain aur dono 1 per km leti hain. Calls 6, 0, 6, 0 hain. Daayin van ko 6 bhejne ka kharcha 4; phir baayin van 0 par hi hai, daayin 6 par, aur baaki calls muft. Total 4.

**Kyun ye example?** Isse dikhta hai ki sirf abhi ka kharcha nahi, positions bhi matter karti hain.

### Brute force

Positions ke pairs ki table sahi hai par har call se badhti hai aur lagbhag n² steps leti hai.

### Optimal

Call `r` ke baad ek van `r` par hai. `F_A[y]` (A `r` par, B `y` par) aur ulta `F_B[y]` rakho. Wahi van agli call le to har state me ek hi raashi judti hai, use ek offset rakho. Doosri van aaye to `r` wali van wahin rehti hai, to `y = r` par ek nayi state banti hai jiski value `min(F[y] + w·|x − y|)` hai. `|x − y|` ko do sides me baanto aur har ek ke liye prefix minimum Fenwick tree rakho.

## Code likho

Input padho, `cheapestTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-post-vans-fixed-order-call-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: nayi state offset ghataye bina daalna.

**Jab lagbhag sab states ek jitna badlein, to states nahi, wo raashi rakho.**
