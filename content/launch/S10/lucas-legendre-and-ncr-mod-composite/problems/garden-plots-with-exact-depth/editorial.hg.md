## Samasya

**(X, Y) tak ke wo pairs gino jinke binomial coefficient me theek e factors p hon.**

```text
Input     Output
3         3
2 3 3 1   8
1 3 5 0   0
2 3 3 2
```

1 aur 2 ko base 3 me jodne par ek carry hota hai, aur C(3, 1) = 3 me ek factor 3 hai. (2, 1) aur (2, 2) ke liye bhi yahi.

## Samasya samjho

- `x` aur `y` ki alag limits hain.
- Depth theek `e` honi chahiye, kam se kam `e` nahi.
- Sirf ginti modulo 1000000007 li jaati hai.

> **Note:** C(x + y, x) me p ke factors ki ginti base p me x aur y jodne ke carries ke barabar hai.

## Hal tak pahuncho

### Example 1: base 2 me do digits chalna

X = 1, Y = 2 aur e = 1 lo. Sirf pair (1, 1) carry karta hai, kyunki binary me 1 + 1 = 10. Pair (1, 2) yaani 01 + 10 me carry nahi. To ginti 1 hai.

**Kyun ye example?** Carry, 1 wale digit se bahar jaata hai, jise DP ko rakhna padta hai.

### Brute force

Har pair par jao aur factors gino. 10^18 limits ke saath ye namumkin hai.

### Optimal

X aur Y ko base p me sabse chhote digit se padho. State me carry, ab tak ke carries, aur x aur y ke neeche wale hisse X aur Y ke neeche wale hisson ke andar hain ya nahi. Limit digit se chhota naya digit flag sach karta hai, bada jhooth, barabar pehle jaisa rakhta hai. To x teen ranges me bantta hai aur y bhi. w by h digit pairs ke rectangle me jinka sum s tak hai unhe triangle numbers se gino. Baaki carry karte hain. Ant me dono flags sach aur e carries lo, aakhri carry kuch bhi ho.

## Code likho

Input padho, `countPlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-plots-with-exact-depth-run]]

Time complexity O(t · L · e), L is the number of base-p digits hai aur extra space O(L) hai.

Aam galti: agla digit pair carry karta hai ya nahi tay karte waqt neeche se aaya carry bhoolna.

**Do alag limits ko do flags chahiye, aur digit pairs area se gine jaate hain.**
