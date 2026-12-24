## Samasya

**Wo orders gino jinme pattern theek k baar dikhe.**

```text
Input   Output
4 1     5
LL
```

4 jagah aur pattern LL me paanch orders LLRL, LLRR, RLLR, LRLL aur RRLL me theek ek LL hai.

## Samasya samjho

- Har jagah `L` ya `R` hai.
- Ginti shuruaat wali jagah se hoti hai, isliye overlap ho sakta hai.
- Ginti 1000000007 se modulo li jaati hai.

> **Note:** Ab tak ka order sirf itne se matter karta hai ki uska aakhri hissa pattern ka kitna bana chuka hai.

## Hal tak pahuncho

### Example 1: match ka hissa bachana

Pattern LLR lo. LL likhne ke baad matched lambai 2 hai. Ek aur L se reset nahi hota: aakhri do akshar ab bhi LL hain, to lambai 2 rehti hai. Phir R pattern poora karta hai.

**Kyun ye example?** Isse dikhta hai ki galat akshar aane par match phenkna zaroori nahi.

### Brute force

2 ki power n orders likho aur har ek me dhoondho. 1000 jagah par ye namumkin hai.

### Optimal

State hai matched lambai `s`, 0 se m-1 tak, aur kitni baar mila. Har `s` aur akshar ke liye `p[:s]` aur akshar jodo. Wo `p` ke barabar ho to ek appearance hai. Nayi lambai wo sabse lamba aakhri hissa hai, m se chhota, jo `p` ki shuruaat ho. Phir counts ko jagah dar jagah aage badhao, `k` se upar wale chhod do. Theek `k` wali values jodo.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:batting-order-pattern-exactly-run]]

Time complexity O(n · m · k) hai aur extra space O(m · k) hai.

Aam galti: poore match ke baad lambai 0 par jaana, jisse overlap wale appearances chhoot jaate hain.

**Pattern ko machine banao, aur machine par chalne ke raaste gino.**
