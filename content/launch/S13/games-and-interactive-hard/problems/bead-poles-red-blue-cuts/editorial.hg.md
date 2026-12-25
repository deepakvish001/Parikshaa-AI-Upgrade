## Samasya

**Moti wali chhadiyon ke saare pairs me gino ki kaatne wala game kaun jeetta hai.**

```text
Input       Output
5           6 2 2
0 0 1 3 2
RBRRB
```

Taakat ke order me designs BB, B, R, RR, RRR hain. Jab ek design doosre ka ulta ho tab dono barabar hain: R ke saath B, aur RR ke saath BB. Baaki me se 6 pairs laal aur 2 pairs neela jeetta hai.

## Samasya samjho

- Cut moti aur uske upar ka sab kuch hata deta hai, to neeche wale moti sabse zyada matter karte hain.
- Do numbers ke moti ek jaise hon tab bhi wo do designs hain.
- Ginti 32 bits se bahar ja sakti hai.

> **Note:** Ek khiladi sirf laal kaatta hai, doosra sirf neela. Isliye har chhadi ka ek xor number yahan kaafi nahi.

## Hal tak pahuncho

### Example 1: B jiske upar teen laal moti hain, R ke saamne

R ko ulta karo: wo B ban jaata hai. BRRR ko B se milao. Pehla moti barabar hai, phir BRRR me laal hai aur B khatam ho gaya. Laal upar hai, to Rani jeetti hai. Neela moti laal chhadi ko cancel karta hai, aur bache hue laal moti Rani ki free chaalein hain.

**Kyun ye example?** Isse dikhta hai ki neeche ka common hissa cancel hota hai aur sirf pehla farak faisla karta hai.

### Brute force

Har pair ko saare cuts ke saath khelo. Ek lamba pair bhi cubic time leta hai, aur pairs 5 billion hain.

### Optimal

Agar chhadiyan ulti hain, to doosra khiladi har cut doosri chhadi par copy karta hai aur jeetta hai. Nahi to ek ko ulta karo. Jab tak common neeche ka hissa bacha hai, copy karne se balance rehta hai, to pehla farak faisla karta hai: laal > khatam > neela. Isse saare designs ka ek order milta hai. Trie banao, ek jaise designs milao, aur har node se pehle khade designs gino: neeli branch, phir node, phir laal branch. Phir se neeche chalo aur har node ke liye uska ulta node rakho. Agar ulta trie se bahar nikal jaaye, to uski jagah wahin tay ho jaati hai aur upar ke saare nodes ke liye wahi rehti hai. Us jagah se upar wale har design ke saath Rani jeetti hai. Design ke khud ke saath wale pairs hatao aur aadha karo.

## Code likho

Input padho, `polePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-poles-red-blue-cuts-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: laal aur neele moti ginna. Neeche ka ek neela moti apne upar ke kitne bhi laal motiyon par bhaari hai.

**Jab game me mirror strategy ho, to common hissa cancel karo aur pehla farak dekho.**
