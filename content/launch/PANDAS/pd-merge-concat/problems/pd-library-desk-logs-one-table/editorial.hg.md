## Samasya

**Kai desks ke logs ko saaf entry numbers wali ek table mein kaise jodein?**

```text
Input   Output
1       3
2 3     1 501 7
2       2 601 9
501 7   1 502 8
502 8
1
601 9
0 2 1
```

Sample 1 mein desk 1 ki do rows aur desk 2 ki ek row hai, to entries 0, 1 aur 2 hain.

## Samasya samjho

- Rows desk ke order mein rehti hain, aur desk ke andar apne order mein.
- Har row ko apni desk yaad rehni chahiye.
- Entry numbers repeat nahi hone chahiye.

> **Note:** naye index ke bina do desks dono ke paas `0` label wali row hoti hai.

## Hal tak pahuncho

### Example 1: do chhoti desks

Desk 1 par kitaabein 3 aur 4 lo, desk 2 par kitaab 5. Simple `concat` labels `0, 1, 0` deta hai, to label 0 poochhne par kitaab 3 aur 5 dono aati hain. `ignore_index=True` ke saath labels `0, 1, 2` hain aur label 0 sirf kitaab 3 hai. `desk` column 1, 1, 2 kehta hai.

**Kyun ye example?** ye wahi repeat hua label dikhata hai jis par sawaal atakta.

### Brute force

Ek Python list rakho aur har desk ki rows usme jodo. List mein jagah hi entry number hai. Sahi hai, par table aur uske columns chhoot jaate hain.

### Optimal

Pehle `assign` se har frame mein `desk` column jodo, saari desks par `enumerate` 1 se shuru karke. Phir `pd.concat` unhe list ke order mein stack karta hai, aur `ignore_index=True` purane labels hata kar zero se ginta hai. Aakhir mein columns maange gaye order mein chuno.

## Code likho

Input padho, `day_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows) hai aur extra space O(rows) hai.

Aam galti: `ignore_index` ke bina `concat` karna, jo index ke bina print karne par sahi lagta hai par sawaalon ka jawab galat deta hai.

**Tables jodne ke baad label par bharosa karne se pehle index dekho.**
