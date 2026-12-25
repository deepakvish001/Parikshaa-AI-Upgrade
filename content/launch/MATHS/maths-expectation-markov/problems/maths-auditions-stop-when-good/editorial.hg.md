## Samasya

**Har audition cost ke liye best expected gain nikalo.**

```text
Input     Output
3 4       13 2
10 1      10 1
4 2       5 4
7 1       13 4
1 0 5 3
```

Cost 1 par 7 ya 10 ka intezaar faayde ka hai. Aadhe cards chalte hain, to do auditions expected hain, liye gaye actor ki quality average 8.5 hai, aur gain 13/2. Cost 3 ya zyada ho to intezaar bekaar hai.

## Samasya samjho

- `w[i]` quality `v[i]` wale cards ki ginti hai; har draw ke baad card wapas jaata hai.
- Har audition ka kharcha `c` hai, safal wale ka bhi.
- Jawab best rukne ke niyam ka average gain hai.

> **Note:** Beete auditions se farak nahi padta. Har baar bas ye sawaal hai ki ye actor kaafi achha hai ya nahi.

## Hal tak pahuncho

### Example 1: do qualities aur beech ka cost

Ek card par 12 aur teen par 4 hai, aur cost 1. 12 ka intezaar average 4 auditions leta hai aur 12 - 4 = 8 deta hai. Kisi ko bhi lene me 1 audition lagta hai aur 6 - 1 = 5 milta hai. To wo rukti hai.

**Kyun ye example?** Isse behtar actor aur zyada auditions ka sauda dikhta hai.

### Brute force

Liye jaane wale cards ka har set try karo. 50000 rows par ye namumkin hai, aur har cost ke liye har line try karna bhi lagbhag 1.5 billion steps hai.

### Optimal

Maan lo `V` se `E[max(X - V, 0)] = c` hota hai. Kisi bhi niyam me final gain zyada se zyada `V` plus hue auditions par `(X - V)+ - c` ka jod hai. Har term ka average zero hai aur rukna aage nahi dekhta, to Wald se jod ka average zero hai: `V` se koi aage nahi. "Pehla X jo kam se kam V ho, le lo" wala niyam theek `V` paata hai. Agar `W` me se `K` cards liye jaate hain jinki quality ka jod `S` hai, to `S - K V = c W`, yaani `V = (S - cW) / K`. `V` badhne par shart ka left side ghatta hai, to binary search li jaane wali rows de deta hai.

## Code likho

Input padho, `bestGains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-auditions-stop-when-good-run]]

Time complexity O((m + q) log m) hai aur extra space O(m) hai.

Aam galti: line ko average quality minus cost par rakhna.

**Fixed cost ke saath best niyam ek tay line hai, aur line wahan hai jahan ek aur try theek apni keemat ke barabar hai.**
