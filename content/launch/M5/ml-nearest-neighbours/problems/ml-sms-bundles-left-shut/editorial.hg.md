## Samasya

**Bundles ko floor ke kram mein kholkar sabse paas ka purana message dhoondho, aur nikaali gayi har distance gino.**

```text
Input     Output
1         2 2.000000 6
6 2 2 3   1 4.000000 8
3 4 0
1 0 0
10 0 1
12 1 1
20 20 2
10 3 1
0 0 5
11 0 4
20 20 0
8 0
5 0
```

Pehla naya message ek bundle kholta hai aur 6 kharch karta hai, doosra do kholta hai aur 8; (20, 20) wala bundle dono baar band rehta hai.

## Samasya samjho

- Centres ka kharch har naye message par lagta hai, chahe ek hi bundle khule.
- Bundle kholne par uske saare messages ka kharch lagta hai.
- $q$ bundle ke andar ho to floor 0 hai, negative number nahi.

> **Note:** Floor sahi kyun hai: $q$ se $x$ aur wahan se centre jaana seedhe raaste se chhota kabhi nahi, isliye $\|q - c\| \le \|q - x\| + \|x - c\|$, aur aakhri hissa zyada se zyada $R$ hai.

## Hal tak pahuncho

### Example 1: ek line par do bundle

Bundle 0 ka centre 10, radius 3 aur messages 8 aur 13 hain. Bundle 1 ka centre 30, radius 6 aur messages 25 aur 36 hain. `q = 15` ke floors 2 aur 9 hain. Bundle 0 kholne par distance 2 milti hai, aur 9 bada hai, isliye ruko. Kharch: 2 + 2 = 4.

**Kyun ye example?** Ek chhoti distance poore bundle ko andar dekhe bina band rakhti hai.

### Brute force

Har distance nikaalna 1000 naye messages par 20 million distances hai, aur usse ginti bhi nahi milti.

### Optimal

Bundle number par stable sort se har bundle ek slice ban jaata hai, andar message index badhte kram mein, isliye slice ki pehli sabse chhoti value tie rule maanti hai. Ek table mein saare floors hain. Sorted floors par chalo, best se upar wale pehle floor par ruko, aur har khuli slice ek step mein nikaalo. Floors badhte hain, isliye rukne ke baad kuch behtar nahi ho sakta.

## Code likho

Input padho, `open_few_bundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m B (d + log B)) plus the messages of the opened bundles hai aur extra space O(n d + m B d) hai.

Aam galti: Centre ki distance ke kram mein jaana. Door ka centre bade radius ke saath paas ke chhote bundle se zyada paas tak pahunch sakta hai.

**Sasta lower bound jo pehle hi bahut bada hai, apne peeche ka saara kaam bacha leta hai.**
