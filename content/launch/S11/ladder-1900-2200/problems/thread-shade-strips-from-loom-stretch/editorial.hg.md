## Samasya

**Har hisse `l..r` ke andar aas-paas ki values ke runs ke alag OR gino.**

```text
Input     Output
4 2       3
1 2 1 4   3
1 3
3 4
```

Looms 1 se 3 me 1, 2, 1 hain. Akele looms 1 aur 2 dete hain, aur har lambi strip 3 deti hai, to 3 shades hain.

## Samasya samjho

- Strip aas-paas ke looms ka run hai, aur uska shade run ka OR hai.
- Alag jagah se aaye barabar shades ek hi gine jaate hain.
- Shade 0 bhi asli shade hai.

> **Note:** Poori line me karib 800 million strips hain, to unhe ek-ek karke nahi likh sakte.

## Hal tak pahuncho

### Example 1: latest start kaise kaam aata hai

Values 2, 1, 2 lo. Right end 2 par shades 1 (start 2) aur 3 (start 1) hain. Right end 3 par 2 (start 3) aur 3 (start 2). Shade 3 ka latest start ab 2 hai, to wo looms 2 se 3 ke andar aata hai. Us hisse ke shades 1, 2 aur 3 hain.

**Kyun ye example?** Isse dikhta hai ki wahi shade baad wale right end par baad ka start paa sakta hai.

### Brute force

Har sawaal me har strip try karo. Tez tareeka, yaani har sawaal me chhoti lists dobara banana, bhi billions steps leta hai.

### Optimal

Right end `r` fix karo. Left end peeche le jaane par sirf bits judte hain, to zyada se zyada 21 alag shades hain. Unhe `r-1` ki list me `a[r]` jodkar nikaalo, aur har ek ka sabse bada start rakho. Har shade ke liye ab tak ke saare right ends me uska sabse bada start yaad rakho. Shade `l..r` me tabhi aata hai jab wo start kam se kam `l` ho. Har shade ka ek nishaan us start par Fenwick tree me rakho, start badhe to nishaan khisakao, aur `l` se aage ke nishaan gino.

## Code likho

Input padho, `shadeCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thread-shade-strips-from-loom-run]]

Time complexity O(n · B · log n + q log q), B = 20 bits hai aur extra space O(2^B + n + q) hai.

Aam galti: shade ko uske pehle start par mark karke baad ka start aane par nishaan na khisakana.

**Jab har right end par bas kuch alag values hon, to unhe list karo aur har value ka latest start rakho.**
