## Samasya

**Khaali worker ko sabse purana wo message do jo usi truck ke kisi doosre message se aage na nikle.**

```text
Input                                                                          Output
1                                                                              {"end": 7, "starts": [[0, 1], [0, 2], [5, 3]]}
{"workers": 2, "messages": [[0, "A", 5, 0], [0, "B", 3, 0], [0, "A", 2, 0]]}
```

Sample 1 mein second 3 par ek worker khaali hai, phir bhi kuch shuru nahi hota. Message 3, message 1 se aage nikal jaata, jo usi truck ka hai aur abhi poora nahi hua.

## Samasya samjho

- Kram sirf ek truck ke andar matter karta hai. Trucks ke beech koi bhi kram sahi hai, aur sabse chhoti `id` pehle dena insaaf hai.
- Truck `next()` se lekar `done` ya `failed` tak band hai.
- Fail hua message apni line mein sabse aage jaata hai, kyunki baad wale us par tike hain.

> **Note:** Asli queues ye key se karti hain: har message mein truck ka number hota hai, aur ek key kabhi do workers ke paas nahi hoti. Isliye speed sabse busy truck par rukti hai; aur workers se uska kaam tez nahi hota.

## Hal tak pahuncho

### Example 1: bank ke counter aur hall mein baithe parivaar

Do counter. Parivaar A ke paas token 1 aur 3 hain, B ke paas 2, C ke paas 4. Token 1 aur 2 bulaaye jaate hain. B pehle nipat jaata hai. Token 3 ko apne hi parivaar ka intezaar hai, isliye token 4 jaata hai.

**Kyun ye example?** Isme baad wala token pehle jaata hai, aur dikhta hai ki ye theek kyun hai.

### Brute force

Waiting list ko aage se dekho aur har wo truck chhodo jo kisi worker ke paas hai. Ek truck ke 20,000 messages pade hon to har baar un sab ko paar karna padta hai, baar baar.

### Optimal

Line mein sirf sabse aage wala hi agla ho sakta hai. Isliye har truck ko ek line do, aur jo trucks khaali hain aur jinki line hai unhe aage wali `id` ke heap mein rakho. Truck heap mein teen palon mein aata hai: pehla message aaya, ek poora hua, ek fail hua. Nikalta wo `next()` mein hai.

## Code likho

Ek `Dispatcher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log m) for each call, for m trucks hai aur extra space O(n) hai.

Aam galti: Kram ko sirf ek lock se theek karna. Tab do workers ek hi truck ke liye rukte hain, aur kisi ko nahi pata ki unme se pehle kaun jaayega.

**Alag trucks saath saath chalao, aur har truck ko ek line mein.**
