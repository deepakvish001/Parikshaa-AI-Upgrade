## Samasya

**Kaunse do collections "mera score" aur "sabse aage kaun" dono jaldi batate hain?**

```text
Input         Output
6             asha ravi
add ravi 10   asha ravi
add asha 10   ravi
top 2
add ravi 5
last
top 1
```

`asha` aur `ravi` 10 par barabar hain, to alphabet tay karta hai. `ravi` ko 5 aur milne ke baad bhi purana jawab `asha ravi` hai, jabki naya `top 1` `ravi` kehta hai.

## Samasya samjho

- Score badh sakta hai, ghat sakta hai ya wahi reh sakta hai.
- Di ja chuki list us pal ka record hai.

> **Note:** Dono collections kabhi alag baat nahi kehni chahiye.

## Hal tak pahuncho

### Example 1: aage nikalna

`om` ko 7 aur `uma` ko 3 do; ranking om, uma hai. Ab `uma` ko 6 aur do. Pehle `uma` ko sorted set se nikaalo, jab uska score abhi 3 hai. Phir 9 store karo, phir wapas daalo. Ranking uma, om ho gayi.

**Kyun ye example?** pupil ki jagah badalti hai, isliye teeno steps ka order zaroori hai.

### Brute force

Sirf map rakho, aur har `top` par saare naam copy karke sort karo. 30000 pupils aur 30000 requests ke saath ye arabon comparisons hain.

### Optimal

`HashMap` naam ka score deta hai. `TreeSet` naamon ko rank order mein rakhta hai: bada score pehle, phir alphabet. Har badlav hai nikaalo, map update karo, daalo, sab O(log n). `top` sirf pehle `k` naam dekhta hai aur unhe nayi list mein copy karta hai, isliye baad ke badlav use chhu nahi sakte.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: map badal dena jab naam abhi sorted set ke andar hai, jiska comparator map padhta hai.

**Nikaalo, badlo, wapas daalo.**
