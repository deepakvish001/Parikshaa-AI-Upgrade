## Samasya

**Miss 0 wali setting do tareekon se dhoondho, ek do readings ki line se aur ek slope meter se, aur bina zaroorat koi test run mat lagao.**

```text
Input          Output
1              1.947368421 spent 4
2 1 3 0.01 4   2.166666667 spent 4
-4 0 1
```

Dono tareeke 4 runs le sakte hain. Chord wala 1.947 par rukta hai, jo sahi setting 2 ke paas hai, aur slope wala 2.167 par, kyunki uske aadhe runs slope meter mein gaye.

## Samasya samjho

- Program har call ginta hai, isliye jo value phir chahiye use sambhal kar rakho.
- `by_slope` mein limit do baar dekhi jaati hai, kyunki ek round mein do runs lag sakte hain.
- Flat line 0 se kabhi nahi milti, isliye wahan khoj rokni padti hai.

> **Note:** Ek tangent step ek chord step se behtar hai, par do chord steps utne hi mehnge hain aur jawab ke paas milkar zyada digits jeette hain.

## Hal tak pahuncho

### Example 1: square wala pump

f(x) = x ka square - 9 lo, x0 = 2, x1 = 5, tol 0.5. Misses -5 aur 16 hain, line 0 se 5 - 16 guna 3 / 21 = 2.714 par milti hai aur miss -1.633 hai. Agli line, 5 aur 2.714 se, 0 se 2.926 par milti hai, jahan miss -0.439 hai: 4 runs ke baad found.

**Kyun ye example?** Isme dikhta hai ki purana point hata diya jaata hai, chahe wo doosri taraf ho.

### Brute force

Har run list mein likho aur uska ant padho. Runs utne hi hain, sirf list badhti hai; asli barbaadi purani setting ko phir chalana hai.

### Optimal

Aakhri do settings aur unki misses rakho. Agli setting hai sabse nayi setting, minus uski miss guna setting ka badlaav divided by miss ka badlaav. Jodi ko khiskao aur theek ek naya run karo. Slope wala tareeka ek setting aur ek miss rakhta hai.

## Code likho

Input padho, `by_chord` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit) hai aur extra space O(1) hai.

Aam galti: Formula ke andar `f` ko kai baar call karna. Jawab wahi rehta hai, par runs double ho jaate hain.

**Jo mehnga hai use gino, aur ek hi number ke liye do baar mat do.**
