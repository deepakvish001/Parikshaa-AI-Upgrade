## Samasya

**Zyada se zyada k bina-fixed sessions cancel karo taaki sabse busy minute jitna ho sake utna chhota ho.**

```text
Input    Output
4 1      2
0 10 0
1 3 0
2 4 0
5 7 0
```

0 se 10 wala session baaki sab ke upar chalta hai. Use cancel karne par zyada se zyada 2 ek saath chalte hain, aur 1 cancel me isse behtar nahi hota.

## Samasya samjho

- Minute `t` par khaali hua hall `t` par hi dobara use ho sakta hai.
- `k` sirf upper limit hai; kam cancel karna bhi theek hai.
- Fixed sessions hamesha rehte hain.

> **Note:** Ek session cancel karne se peak ek nahi ghatta: alag time ke peaks ko alag sessions chahiye.

## Hal tak pahuncho

### Example 1: naye aane wale ko hatana sahi nahi

Sessions 0 se 10, 1 se 5 aur 6 se 9 lo, ek cancel aur 1 hall ke saath. Minute 1 par do chal rahe hain. Naya 1 se 5 hatao to 0 se 10, 6 par phir takrayega. 0 se 10 hatao, jo sabse der se khatam hota hai, to dono takkar mit jaati hain.

**Kyun ye example?** Dono choice minute 1 theek karti hain, par sirf sabse bada end aage bhi madad karta hai.

### Brute force

Zyada se zyada k sessions ka har set try karo aur baaki ka peak nikaalo. Sets exponential hain.

### Optimal

Sawaal ulta poochho. h halls ke liye kam se kam kitne cancel chahiye? Start time se chalo, aur jab h + 1 sessions chalein, unme se ek ko abhi jaana hoga. Sab is minute ko cover karte hain, to jo sabse aage tak jaata hai aur cancel ho sakta hai use hatana best hai. Koi aisa na ho ya budget khatam ho, to h fail. Zyada halls se nuksaan nahi, to 0 se n tak h par binary search karo. Do heaps se ek check O(n log n) me.

## Code likho

Input padho, `fewestHalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-halls-after-dropping-bo-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: peak minus k jawab dena, ya jo session aakhri me shuru hua use hata dena.

**Jab takkar me hatana hi pade, to wo interval hatao jo aage sabse der tak rasta rokta hai.**
