## Samasya

**n crate ke wazan likho jinka sabse chhota gayab wazan k ho aur total diya hua ho, aur sabse bhaari crate jitna ho sake halka ho.**

```text
Input    Output
7 3 20   5
         0 1 2 5 4 4 4
```

Wazan 0, 1 aur 2 me 3 kilo lagte hain. Baaki chaar crate 17 kilo baantte hain, aur unme se ek ko 5 hona padta hai.

## Samasya samjho

- `k` khud nahi aana chahiye, par `k` se bade wazan aa sakte hain.
- `0` aam wazan hai, aur `k` 0 ho to wahi gayab hai.
- Sirf sabse bhaari wazan judge hota hai; list koi bhi sahi ho sakti hai.

> **Note:** k par jo gap hai wahi seedhe average ko fail karta hai.

## Hal tak pahuncho

### Example 1: extra crate jo sab bhaari nahi ho sakte

n = 8, k = 4 aur total 16 lo. Pakke crate 0, 1, 2, 3 me 6 lage, to chaar crate ke liye 10 bache. Ye 4 se neeche aa jaate hain, kyunki chaar 3 se 12 banta hai. To sabse bhaari 3 hai. Total 20 ho to rest 14 hai, jo 12 se zyada hai. Bhaari crate ko 5 ya zyada chahiye, to zyada se zyada 2 bhaari. Maximum 5 par do bhaari crate 10 dete hain aur do halke 6, jo 14 ke liye kaafi hai.

**Kyun ye example?** Isse dono case dikhte hain aur ye ki bhaari crate ki ginti kyun matter karti hai.

### Brute force

0 se limit badhao aur har limit ke andar n wazan ki har list try karo. Paanch crate ke baad ye bahut tezi se badhta hai.

### Optimal

k se neeche har wazan ka ek crate lo. Bacha hua rest aur m = n-k maano. Agar rest, m guna (k-1) tak hai, to maximum k-1 rehta hai. Warna kuch crate kam se kam k+1 ke hain. j bhaari crate se j(k+1) se lekar m(k-1) plus j(M-k+1) tak har jod banta hai. Bada j upar ki had badhata hai, to sabse bada j lo jitna rest de sake. j 0 ho to -1. Phir M ek division se milta hai aur crate greedy se bharo.

## Code likho

Input padho, `packCrates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lightest-heavy-crate-missing-w-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Average ko maximum maanna aur kisi crate ko theek k kilo de dena.

**Ek value mana ho to gino kitni cheezein uske paar koodti hain.**
