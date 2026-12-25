## Samasya

**Har roll number ka room kaise rakhein ki sirf thode records mein dhoondna pade?**

```text
Input      Output
5 5        new
1 -7 101   new
1 8 102    3 2 8 -7
4 3        101
2 -7       absent
2 13       2 0
```

Paanch buckets mein -7 ka remainder -2 aata hai, 5 jodne par 3, yaani 8 wala hi bucket. Roll 8 baad mein aaya aur aage baitha hai. 13 dhoondne par wahi chain chalti hai aur kuch nahi milta.

## Samasya samjho

- Do rolls ek hi bucket mein ho sakte hain, isliye chain mein poora roll compare karna padta hai.
- Har roll ek hi baar rakha jaata hai; doosra put uska room badalta hai.

> **Note:** sabse chhote int ka koi positive jodidar nahi hota, isliye roll ka sign badalna safe nahi.

## Hal tak pahuncho

### Example 1: ek chain mein teen rolls

Teen buckets lo aur 3, 6 aur 9 put karo. Sabka remainder 0 hai, aur har ek aage judta hai, to chain 9, 6, 3 padhti hai. 6 hatao: node 9 ke andar wala link ab node 3 ko point karta hai, aur node 6 lauta diya jaata hai. Chain 9, 3 padhti hai.

**Kyun ye example?** beech ka node peeche wale node ko khoye bina nikal jaata hai.

### Brute force

Ek lambi list rakho aur har operation par poori mein dhoondo. 2000 records par har baar 2000 step tak lag sakte hain, chahe buckets kitne bhi rakh sakte the.

### Optimal

Hash roll ka m se non-negative remainder hai, isliye ek roll hamesha usi bucket mein jaata hai. Sirf wahi chain dhoondo. Node tak le jaane wale link ka pointer pehle node aur baaki nodes dono ke liye chalta hai: hatane ke liye us link mein agla node likh do. Naye nodes aage judte hain, jo ek step ka kaam hai. Table free karte waqt har chain node by node free hoti hai aur phir bucket array.

## Code likho

Input padho, `reg_put` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L), where L is the chain length hai aur extra space O(m + q) hai.

Aam galti: roll % m ko seedha index bana lena, jo negative roll par negative hota hai.

**Pehle bucket tak hash se pahuncho, phir chain mein key khud compare karo.**
