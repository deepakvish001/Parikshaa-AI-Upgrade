## Samasya

**Har subject ka average aur ginti sirf uske asli marks par do.**

```text
Input                   Output
1                       70.000000 25.000000 50.000000 0.000000
3 4                     3 2 2 0
80.00 nan 40.00 nan
60.00 50.00 inf nan
70.00 0.00 60.00 -inf
```

Subject 2 mein ek absent bachcha, 50 aur 0 hain. 0 asli mark hai, isliye average 50 / 2 = 25 hai aur ginti 2.

## Samasya samjho

- `nan` aur `inf` failte hain: jod mein ek bhi ho to poora jod kharab.
- Kis number se divide karna hai, wo har subject ka alag hai.
- Jis subject mein asli mark nahi, uski ginti 0 hai aur us se divide nahi karna.

> **Note:** Asli data mein lagbhag hamesha khaali jagah hoti hai. Unhe rehne do to un par train hone wale model ke andar jaldi hi sirf `nan` bachta hai.

## Hal tak pahuncho

### Example 1: class tests ka ek hafta

Column 40, `nan`, 0, 80, `inf` lo. Finite marks 40, 0 aur 80 hain. Unka total 120 aur ginti 3 hai, isliye average 40 hai. Saari 5 rows se divide karte to 24 aata.

**Kyun ye example?** Isme dono tarah ke kharab cell hain aur ek asli 0 bhi, jo rehna chahiye.

### Brute force

Har subject ke liye `if` ke saath bachchon par neeche chalo. Sahi hai, par badi table par Python loop dheema hai.

### Optimal

Poori table se poocho ki kaunse cells finite hain. `True` aur `False` ki wahi table har column mein jodo to ginti hai. Ek copy ke kharab cells mein 0 rakho, taaki wo kuch na jodein, aur har column jodo. Total ko ginti se divide karo. Jahan ginti 0 hai wahan total bhi 0 hai, isliye 1 se divide karne par wahi 0.0 milta hai jo chahiye.

## Code likho

Input padho, `subject_averages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: `np.nanmean` lagana. Wo `nan` ko chhodta hai, par `inf` andar rehta hai aur average `inf` ho jaata hai.

**Pehle asli cells par nishaan lagao, phir wahi nishaan jod aur ginti dono chunein.**
