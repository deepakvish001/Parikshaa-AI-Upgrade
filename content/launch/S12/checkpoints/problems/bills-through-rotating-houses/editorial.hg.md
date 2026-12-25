## Samasya

**Sabhi bills paas karne ke sabse kam din aur pehle baithne wala sadan batao.**

```text
Input     Output
4 3 2     3 1
1 2 1 2
1 2
2 3
1 4
```

Sadan 1 pehle ho to chain 1, 2, 3 teen din leti hai, har sadan badalne par ek, aur bill 4 din 2 par aa jaata hai.

## Samasya samjho

- Sadan sirf apne bills paas karta hai.
- Ek hi sadan ke chain wale bills ek hi sitting me paas ho jaate hain.
- Baari kisi sadan ko nahi chhodti, chahe uske paas kaam na ho.

> **Note:** Niyamon ka chakkar ho to `-1`, pehla sadan koi bhi ho.

## Hal tak pahuncho

### Example 1: baari ke ulte teen bills

k = 3 lo aur sadan 3, 2, 1 ke bills ki chain. Sadan 1 pehle ho to bill 1 din 3 par, bill 2 din 5 tak rukta hai, aur bill 3 din 7 tak. Sadan 3 pehle ho to din 1, 3 aur 5, yaani 5 din.

**Kyun ye example?** Isse dikhta hai ki do bills ke beech intezaar baari par nirbhar hai, aur pehla sadan jawab badalta hai.

### Brute force

Din ba din chalo aur har din saare bills dekho. Lambi chain ko karib 200000 din chahiye, to ye arbon steps hai.

### Optimal

Bill jaldi paas karna kabhi nuksaan nahi karta. Pehla sadan tay karo. Bill v apne sadan ke us pehle din paas hota hai jo zaroori bills ke aakhri din se pehle na ho: us din me `(h - first - ready) mod k` jodo, din 0 se ginte hue. Bills ko topological order me lo. Saare k ≤ 8 pehle sadan try karo. Order me koi bill na aaye to chakkar hai.

## Code likho

Input padho, `planSittings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bills-through-rotating-houses-run]]

Time complexity O(k · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: chain me sirf sadan badalne ki ginti karna. Baari me beech ke sadan bhi aate hain.

**Tay baari me intezaar ek remainder ban jaata hai.**
