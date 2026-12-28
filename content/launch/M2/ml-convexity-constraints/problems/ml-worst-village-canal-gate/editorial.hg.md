## Samasya

**Har gate setting ke liye sabse badi pareshani, wahan chalne wale slopes ki range, aur ye batao ki koi setting isse achhi hai ya nahi.**

```text
Input             Output
1                 4.000000000 -1.000000000 -1.000000000 0
3 3               2.000000000 -1.000000000 0.500000000 1
-1.00 0.50 2.00   6.000000000 2.000000000 2.000000000 0
4.00 1.00 -6.00
0.00 2.00 6.00
```

Setting 2 par pehle do gaon 2 par barabar hain. Unke slopes -1 aur 0.5 hain, aur 0 unke beech hai, isliye 2 best setting hai.

## Samasya samjho

- Range sirf un gaonon se banti hai jo is setting par sabse upar hain.
- Ek hi gaon upar ho to range ke dono sire ek hi number hain.
- Curve ka farsh flat ho to kai settings best ho sakti hain.

> **Note:** Aise curves par neeche utarne wale methods kone par range ka koi bhi slope le sakte hain. Function max(0, x), jo kai networks mein lagta hai, uski range 0 par 0 se 1 tak hai.

## Hal tak pahuncho

### Example 1: do gaon jo ulti taraf kheenchte hain

Pareshaniyan -3x + 6 aur x - 2. x = 2 par dono 0 hain, isliye range -3 se 1 tak hai aur usme 0 hai: best. x = 3 par wo -3 aur 1 hain; sirf doosra upar hai, range bas 1 hai, isliye baayein jaane se fayda hai.

**Kyun ye example?** Isme ek kona hai, aur uske paas ek aisi jagah jahan ek hi gaon upar hai.

### Brute force

Dono taraf bahut chhota kadam lo aur slopes naapo. Aam floats mein kadam ka size chunna jua hai; ye sirf exact numbers ke saath surakshit hai.

### Optimal

Table banao jisme har gaon ki row aur har setting ka column ho. Column ki sabse badi value sabse badi pareshani hai. Jo gaon chhoot ke andar us tak pahunchte hain unhe mark karo, aur unka sabse chhota aur sabse bada slope lo. Agar 0 andar hai, to point se jaane wali flat line har jagah curve ke neeche rehti hai, isliye kuch bhi isse neeche nahi.

## Code likho

Input padho, `gate_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m q) hai aur extra space O(m q) hai.

Aam galti: Floats ko `==` se compare karna. x = 0.3 par do gaon jo kaagaz par barabar hain, aakhri digit mein alag hote hain, aur aadha kona gayab ho jaata hai.

**Kone par dono taraf ke beech ke saare slopes rakho, aur unmein 0 dhoondho.**
