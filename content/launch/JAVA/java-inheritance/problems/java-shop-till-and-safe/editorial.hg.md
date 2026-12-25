## Samasya

**Child class till mein safe kaise jode aur paisa dena aur ginna till ko hi karne de?**

```text
Input   Output
100 3   150 0
1 50    40 110
3 40    yes 10 110
2 30    2
```

Till 100 se shuru hota hai aur 50 leta hai, to 150. 40 wala lock 110 safe mein bhejta hai. 30 dene ke liye safe se kuch nahi chahiye, to cash 10 reh jaata hai. Ek take aur ek payment se `served` 2 hota hai.

## Samasya samjho

- `cash` `protected` hai, isliye `ShopTill` use badal sakta hai; `served` `private` hai, isliye sirf `Till` ginta hai.
- Lock kabhi cash mein paisa nahi jodta.

> **Note:** jo payment fail ho wo cash aur safe dono ko waisa hi chhode.

## Hal tak pahuncho

### Example 1: chhota pada till

8 se shuru karo aur 3 wala lock lagao: cash 3, safe 5. Ab 7 do. Cash mein 4 kam hai, aur 3 plus 5 se 7 ho jaata hai, to 4 idhar aata hai: cash 7, safe 1. `super.pay(7)` paisa deta aur ginta hai, cash 0 aur safe 1 bachta hai. Ab 2 ka payment fail hota hai, aur dono rakam wahi rehti hain.

**Kyun ye example?** isme dikhta hai ki safe se sirf kam pad raha hissa nikalta hai.

### Brute force

Child mein doosra cash field aur doosra counter rakhna compile ho jaata hai, par `take` abhi bhi parent ka `cash` badalta hai, isliye dono hisaab alag ho jaate hain aur print kiye numbers galat aate hain.

### Optimal

`protected` member child classes ke liye khula hai, isliye `lock` paisa seedha `cash` se naye field `safe` mein le jaata hai, sirf jab cash `keep` se upar ho. Override kiya `pay` safe se gap bhar sake to cash bharta hai, phir `super.pay(a)` lautata hai, jo check karta, ghatata aur ginta hai. Paisa kam ho to child kuch nahi chhoota aur parent `false` deta hai.

## Code likho

Ek `ShopTill` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ye jaane bina paisa idhar udhar karna ki payment ho payega ya nahi.

**Jitna badalna zaroori hai protected field se badlo, baaki kaam parent ko karne do.**
