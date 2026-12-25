## Samasya

**Har sawaal me recruit ko din l se din r tak follow karo aur har din ke baad ki himmat ka jod do.**

```text
Input     Output
4 4       26
9 9 2 9   5
4 3 1 5   7
1 4       4
2 3
3 4
1 1
```

Din 1 wale recruit ki shaam ki himmat 4, 7, 6 aur 9 hai, to 26 sikke. Din 3 wale ki 1 aur 6 hai, to 7.

## Samasya samjho

- Himmat din `l` ki subah 0 se shuru hoti hai.
- Wo din ke level ko kabhi paar nahi karti.
- Sikke drill ke baad wali himmat par milte hain.

> **Note:** Kaam par maujood saare recruits ko ek hi level aur ek hi step milta hai. Sirf unki himmat alag hai.

## Hal tak pahuncho

### Example 1: level ke paas koi nahi

Levels 20, 20, 10 hain aur steps 20, 3, 2. Din 2 ke baad pehle recruit ki himmat 20 aur doosre ki 3 hai. Din 3 ka level 10 hai. Pehla 18 par girta hai, doosra 5 par chadhta hai, aur naye ko 2 milta hai.

**Kyun ye example?** Is din beech ka block khaali hai. Aage wala neeche jaata hai, peeche wale upar, aur level par koi nahi rukta.

### Brute force

Har recruit ko akele follow karo. 30000 sawaal, har ek karib 60000 din ka, matlab ek billion se zyada steps.

### Optimal

Har joining din par ek recruit rakho. Kam himmat wala zyada wale se kabhi aage nahi nikalta, aur barabar wale barabar rehte hain. Naye ki himmat 0 hai, isliye joining dinon ke saath himmat kabhi badhti nahi. Ek din me `aim + step` se upar wale `step` khote hain, `aim − step` se neeche wale `step` paate hain, aur beech ke block ko theek `aim` milta hai. Antar Fenwick tree me rakho aur block ke kinaare descent se dhoondho. Beech ke block ke andar ka antar hamesha ke liye 0 ho jaata hai, isliye saari safaai kul n steps leti hai. Doosra tree har badlav ko uske din se guna karke rakhta hai. Tab din `r` tak ke sikke `(r + 1) · courage` minus wo doosra jod hain.

## Code likho

Input padho, `totalWages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:recruit-courage-daily-wages-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: block ke kinaare badalna par beech ke block ke andar purane antar chhod dena.

**Jab niyam kram bachaata hai, to saare shuruaati points ko blocks me ek saath chalao.**
