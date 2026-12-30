## Samasya

**Har balance ko uske apne end tak rakho, aur mare hue balance kram se de do.**

```text
Input          Output
9              a1 miss
10 4           b2 40
put 0 a1 250   b2 miss
put 0 b2 40    swept a1 b2
get 10 a1      swept a1
get 12 b2
get 13 b2
sweep 13
put 13 a1 90
sweep 40
```

`a1` aur `b2` same second me rakhe gaye, par `a1` ka end 10 hai aur `b2` ka 13. 13 ka `sweep` dono ko list karta hai, `a1` pehle. 13 par rakha naya balance 23 tak jeeta hai.

## Samasya samjho

- End sirf `put` par ek baar nikalta hai. Read sirf compare karta hai.
- Jitter card ke naam se aata hai, isliye har server same card ko same end deta hai, aur test use dohra sakta hai.
- 0 bhi balance hai. `None` ko jaancho, "false" ko nahi.

> **Note:** Theek end par kuch nahi hota. Class ke paas ghadi nahi hai; mara hua balance tab tak pada rehta hai jab tak koi read, put ya sweep na kare.

## Hal tak pahuncho

### Example 1: ek card jo samay par phir se rakha gaya

`life` 5 aur `spread` 0 lo. 0 par `put` pair (5, a) dalta hai. 3 par `put` (8, a) dalta hai, aur dictionary ab 8 kehti hai. 5 par `sweep` (5, a) nikalta hai, dekhta hai ki card ka end 8 hai, aur sirf pair ko phenkta hai. Balance 8 tak zinda rehta hai.

**Kyun ye example?** Heap ke beech se purane pairs nikalna dheema hai. Unhe chhod dena aur upar aane par jaanchna sasta aur surakshit hai.

### Brute force

Har `sweep` me har balance ko dekho. Thode cards par theek hai; lakhon cards par har sweep station ka baaki kaam rok dega.

### Optimal

Dono structures ek ek sawaal ke liye hain. Dictionary batati hai "balance kya hai aur kab tak", heap batata hai "agla kaun marega". Har `put` ek pair jodta hai, aur har pair heap se ek hi baar nikalta hai, isliye saare sweeps milkar puts se zyada kharch nahi karte. End ke baare me aakhri baat hamesha dictionary ki hai.

## Code likho

Ek `BalanceCache` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n) per call, spread over the calls hai aur extra space O(p) for p puts not yet swept hai.

Aam galti: Read ko life badhane dena. Busy cards ke liye ye achha lagta hai, par inhi cards ka balance sabse zyada badalta hai, aur unka purana balance kabhi nahi hatega. Yahan life ek vaada hai ki jawab kitna purana ho sakta hai.

**End rakhte samay tay karo, key se use thoda khiskao, aur kisi read ko use badalne mat do.**
