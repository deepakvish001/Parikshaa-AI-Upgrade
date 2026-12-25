## Samasya

**Permits ki sabse chhoti kul fee nikaalo jisse town 1 se kam se kam need dukaanein pahunch me aayein.**

```text
Input     Output
3 3 1 1   3
3
1 3 8
1 2 2
2 3 1
```

Town 3 hi dukaan hai. Seedha road 8 ka hai, jabki town 2 wale do roads ko permits 1 aur 0 chahiye, kul 3.

## Samasya samjho

- `mask` batata hai road kaunse permits maangta hai; saare hone chahiye.
- Permit ek hi baar khareeda jaata hai, to fee use kiye sets ka OR hai.
- List me se sirf `need` dukaanein pahunch me chahiye.

> **Note:** Zyada permits se koi road band nahi hota, to permits badhane par kaam karne wale jawab bas badhte hain.

## Hal tak pahuncho

### Example 1: ek mehenga permit banaam kai saste

Maano dukaan ka ek road permit 4 maangta hai, fee 16, aur lamba raasta permits 0, 1, 2 aur 3, fee 15. Pehle bit 4 hatane ki koshish safal hoti hai, kyunki lamba raasta chalta hai. Uske baad koi bit nahi hat sakta, to fee 15 hai.

**Kyun ye example?** Isse dikhta hai ki sabse bada bit pehle kyun tay karna hai.

### Brute force

Permit sets 0, 1, 2 aur aage try karo aur har ek par graph search karo. 60000 roads par ye das lakh searches tak ho sakti hai, bahut slow. Har town par ek set rakhne wala shortest path bhi galat hai, kyunki abhi chhota set aage bura ho sakta hai.

### Optimal

`2^b` saari chhoti fees ke jod se bada hai. Isliye koi kaam karne wala set bit 19 ke bina ho to jawab me wo bit nahi hoga. Saare bits se shuru karo, aur har bit ko upar se neeche hatao agar sirf fit hone wale roads se kam se kam `need` dukaanein pahunch me rahein. Har check ek graph search hai.

## Code likho

Input padho, `minPermitFee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-permit-set-for-shops-run]]

Time complexity O(20 · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: OR ko distance maan kar Dijkstra chalana. Sets aise order nahi hote: do raaste aage ke alag roads ke liye best ho sakte hain.

**Jab cost ek mask ho aur zyada hamesha allowed ho, to bits upar se tay karo.**
