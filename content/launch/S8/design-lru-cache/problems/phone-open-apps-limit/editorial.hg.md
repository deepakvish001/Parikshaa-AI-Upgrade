## Samasya

**Zyada se zyada limit apps khule rakho aur teen tarah ke operations ka jawab do.**

```text
Input   Output
2 6     -1
O 5     -1
O 8     5
P       5
O 3     8
P       0
C 5
```

Apps 5 aur 8 khulte hain, to previous app 5 hai. 3 kholne par teen apps ho jaate hain jabki jagah do ki hai, to 5 band hota hai. Ab previous app 8 hai, aur 5 band karne par kuch nahi milta.

## Samasya samjho

- `O app` app ko sabse nayi jagah par le jaata hai aur sabse purana band kar sakta hai.
- `C app` use kisi bhi jagah se hata deta hai.
- `P` sirf doosra sabse naya dekhta hai, kuch nahi badalta.

> **Note:** Pehle se khule app ko dekhne par kuch band nahi hota.

## Hal tak pahuncho

### Example 1: beech se band karna

3 jagah lo, 1, 2, 3 kholo. 2 band karo. Kram 1, 3 hai. Ab `P` par 1 aata hai. 4 kholne par teen apps hote hain aur kuch band nahi hota.

**Kyun ye example?** Isse dikhta hai ki beech se hatane par baaki apps ka kram bana rehna chahiye.

### Brute force

List rakho aur har operation par app ko usme dhoondho. 25000 khule apps par ye karodon steps hain.

### Optimal

App se chain ke node tak map rakho, chain dono taraf judi ho. Kholne par node maujood ho to nikalo aur naye sire par jodo, phir zyada apps ho to sabse purana hatao. Band karne par node nikal kar bhool jao. Naye sire se doosra node `P` ka jawab hai.

## Code likho

Ek `OpenApps` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-open-apps-limit-run]]

Time complexity O(q) hai aur extra space O(limit) hai.

Aam galti: pehle se khule app ko naye sire par na le jaana.

**Jab hatana kahin se bhi ho sakta ho, to dono taraf link rakho.**
