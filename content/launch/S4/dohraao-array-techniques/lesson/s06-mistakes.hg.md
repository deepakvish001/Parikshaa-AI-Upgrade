1. **`int` prefix sum.** Totals jaldi 2^31 paar karte hain. `long long` ya `long` lo.
2. **`a[l..r]` ke liye `pre[r] - pre[l]`.** `pre[0] = 0` ke saath ye `pre[r + 1] - pre[l]` hai. 1-element range par jaancho.
3. **`diff[r + 1]` bhool jaana.** Difference array ka size `n + 2` rakho.
4. **Negative values par sum window.** Window ke niyam ko aisi values chahiye jo negative na hon. Kadane ya prefix sums lo.
5. **`best = 0` ke saath Kadane.** Jab har value negative ho, ye 0 print karta hai.
6. **Unsorted data par two pointers.** "1 value hatao" wale saboot ko sorted kram chahiye.
7. **`r - l` ki jagah 1 pair ginna.** Jab `a[l] + a[r]` fit hai, to beech ka har partner bhi fit hai.
8. **C++ me `v.size() - k`.** Unsigned wrap-around. `i + k <= n` likho.
9. **Window valid hone se pehle `best` update karna.** Pehle chhota karo, phir `r - l + 1` naapo.
10. **Sirf samples par jaanchna.** n = 1, saari barabar values, saari negative values, k = n, aur sabse badi values try karo.
