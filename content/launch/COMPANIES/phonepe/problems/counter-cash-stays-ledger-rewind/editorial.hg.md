## Samasya

**Marks aur rewind wala ledger chalao jisme cash bacha rahe, aur sabse ameer account batao.**

```text
Input         Output
3 9           100
CASH 1 100    OK 1
SEND 1 2 60   OK
MARK noon     40
CASH 3 40     OK 2
SEND 2 3 50   3 90
RICH          OK 1
BACK noon     40
BALANCE 3     2 60
RICH
```

Transfer 1 mark `noon` se pehle hua, transfer 2 uske baad. BACK noon sirf transfer 2 undo karta hai, to account 2 ko 50 wapas milte hain aur account 3 ke paas 40 cash rehta hai.

## Samasya samjho

- Sirf sends aur reversals undo ho sakte hain.
- BACK ke baad mark rehta hai, to usi par dobara rewind kar sakte ho.
- Balances ko 64 bits lag sakte hain.

> **Note:** Rewind ke baad koi balance negative nahi: wo mark ke waqt ka balance plus tab se mila cash hai.

## Hal tak pahuncho

### Example 1: rewind se undo hota ek reversal

Account 1 ko 8 rupaye milte hain aur wo 8 account 2 ko bhejta hai. Mark lagao, phir transfer reverse karo: account 1 ke paas phir 8. Mark par BACK karo: reversal undo hota hai, account 2 ke paas 8, aur transfer phir ek baar reverse ho sakta hai.

**Kyun ye example?** Isse dikhta hai ki reversal bhi ek action hai jise log me likhna padta hai.

### Brute force

Har RICH par saare accounts dekho, ya har MARK par saare balances copy karo. Das lakh accounts aur 80000 commands par ye tens of billions steps hai.

### Optimal

Har successful send ya reversal ek log me jodo. Mark log ki length rakhta hai, aur har naam ke liye mark stack par uske marks ki positions rakho. BACK us length tak log pop karke har entry ulti lagata hai; ek entry ek hi baar pop hoti hai, to saare rewind milakar sasta hai. Accounts par max segment tree, barabari me left child lekar, root par RICH ka jawab deta hai.

## Code likho

Input padho, `runLedger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-cash-stays-ledger-rewi-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: mark par balances ka poora snapshot save karna. Ye slow hai, aur wapas laane par cash bhi gayab ho jaata hai.

**Wahi badlaav log karo jinhe undo karna pad sakta hai, aur kuch nahi.**
