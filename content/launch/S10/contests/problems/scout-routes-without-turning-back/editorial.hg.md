## Samasya

**s se t tak T raaston wale wo routes gino jo kabhi turant wapas nahi mudte.**

```text
Input       Output
4 5 1 1 3   4
1 2
2 3
3 4
4 1
1 3
```

Post 1 se post 1 tak 3 raaston ke chaar routes do triangles hain, dono do directions me.

## Samasya samjho

- Route uske posts ki list hai.
- Sirf abhi use kiya raasta mana hai, ek kadam ke liye.
- T 10^18 tak hai, to kadam ek ek karke nahi chal sakte.

> **Note:** Raaste ki direction wali state sahi hai, par aisi states bahut zyada hain.

## Hal tak pahuncho

### Example 1: ek star

Ek center jiske teen raaste hain. Center se do kadam me wapas center namumkin hai: A·A 3 ginta hai, aur D poore 3 hata deta hai. Ek leaf se do kadam baaki do leaves tak jaate hain.

**Kyun ye example?** Isse saaf dikhta hai ki ghataav kaun se walks hatata hai.

### Brute force

Posts ke pairs par T baar chalo. T bahut bada hai. 870 directions wali matrix bhi bahut badi hai.

### Optimal

Maano W[k] k raaston wale allowed routes ginta hai. A·W[k-1] pehla kadam chunta hai aur phir ek allowed route; galat wale wo hain jinka route turant wapas jaata hai. k ≥ 3 par har post ke liye aise (deg - 1) · W[k-2] hain, aur k = 2 par deg. To W[k] = A·W[k-1] - (D - I)·W[k-2]. t wala column do lengths ke liye 2n size ke vector me rakho aur matrix ki power T - 2 tak le jao.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scout-routes-without-turning-b-run]]

Time complexity O(n^3 log T) hai aur extra space O(n^2) hai.

Aam galti: k = 2 par bhi general rule lagana. Wahan poori degree ghatani padti hai.

**U-turn rokne ke liye sirf pichli do layers chahiye, har raaste ki state nahi.**
