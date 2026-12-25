## Samasya

**Alag naam wali do files jodne ke baad kin loans par paisa baaki hai?**

```text
Input       Output
1           2
4 2         1 70 12
1 70 10 0   2 70 6
2 70 9 2
3 80 5 0
4 90 30 0
70 7 4
80 14 10
```

Sample 1 mein loan 1 aur 2 kitaab 70 par late hain aur 12 aur 6 dena hai. Loan 3 time par hai aur loan 4 ka koi rule nahi.

## Samasya samjho

- Key ek taraf `book` hai aur doosri taraf `code`.
- `days` aur `fee` dono taraf hain, alag matlab ke saath.
- Jaldi lautane par negative fine nahi hota, aur poora chuka hua loan list mein nahi aata.

> **Note:** takraane wale har column ko suffix se padho, aur dekho kaunsi side kaunsi hai.

## Hal tak pahuncho

### Example 1: ek late loan

Ek loan lo jo 9 din rakha aur 3 rupaye diye, aur rule mein 5 free din aur 2 rupaye roz. Merge ke baad columns hain `days_loan` 9, `days_rule` 5, `fee_loan` 3 aur `fee_rule` 2. Extra din 4 hain, fine 8 hai, aur 5 rupaye due hain.

**Kyun ye example?** chaaron takraane wale columns ek ek baar use hote hain.

### Brute force

Har loan ke liye saare rules mein uski kitaab dhoondo, due nikaalo aur tuples ki list sort karo. Sahi hai, par har loan par wahi dhoondna dobara hota hai.

### Optimal

`left_on="book"` aur `right_on="code"` wala `merge` files jodta hai, aur inner join bina rule wali kitaabein khud hata deta hai. Suffixes batate hain har `days` aur `fee` kahan se aaya. Extra din zero par clip karo, rate se guna karo, diye rupaye ghatao, positive rows filter karo, aur `ascending=[False, True]` se sort karo.

## Code likho

Input padho, `fines_due` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + m) hai aur extra space O(n + m) hai.

Aam galti: dono suffixes ulte likhna, jisse bina error ke free din ko rakhe din maan liya jaata hai.

**Suffixes table ke naam par rakho, to formula rule jaisa padha jaata hai.**
