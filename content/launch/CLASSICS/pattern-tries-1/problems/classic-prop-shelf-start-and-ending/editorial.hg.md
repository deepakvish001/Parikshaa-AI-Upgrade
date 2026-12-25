## Samasya

**Ek class banao jo diye gaye start aur ending wale label ka sabse bada index lautaye.**

```text
Input     Output
3 4       0
lantern   1
ladder    2
drum      -1
la rn
la er
d m
lo m
```

`la` aur `rn` sirf `lantern` (index 0) par fit hai, `la` aur `er` sirf `ladder` (1) par, `d` aur `m` sirf `drum` (2) par, aur `lo` kahin nahi.

## Samasya samjho

- Dono shartein ek hi label par sach honi chahiye.
- Dono hisse label ke andar overlap kar sakte hain.
- Ek jaise labels alag boxes hain, aur bada index jeetta hai.

> **Note:** Queries bahut hain, isliye kaam labels rakhte waqt karna hai, poochhe jaane par nahi.

## Hal tak pahuncho

### Example 1: alag labels ke start aur ending

Labels `tabla` aur `banjo` lo, aur start `ta`, ending `jo` poochho. `tabla` sahi shuru hota hai par `la` par khatam. `banjo` sahi khatam hota hai par `ba` se shuru. To jawab -1 hai.

**Kyun ye example?** Start aur ending ke alag alag jawab do labels mila dete aur ek box print ho jaata.

### Brute force

Har query par saare labels aakhir se dekho. 5000 labels aur 20000 queries me kuch fit na ho to ye karib das crore checks hain.

### Optimal

Do sharton ko ek shuruaat bana do. `drum` jaise label ke liye `drum{drum`, `rum{drum`, `um{drum`, `m{drum` aur `{drum` daalo, jahan `{` letters se bahar ka nishaan hai. Raaste ke har node par index likho. Labels kram se aate hain, to aakhri likha hua sabse bada hota hai. Query `ending{start` par chalti hai aur node padhti hai, ya raasta na mile to -1 deti hai.

## Code likho

Ek `PropShelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-prop-shelf-start-and-e-run]]

Time complexity O(n · L^2 + q · L) hai aur extra space O(n · L^2 · 27) hai.

Aam galti: nishaan chhod dena, jisse walk ending se label me phisal jaati hai, ya node par pehla index rakhna.

**Har ending ko word ke aage rakh do, to do taraf ka sawaal prefix ka sawaal ban jaata hai.**
